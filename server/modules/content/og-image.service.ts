import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

interface CacheEntry {
  url: string | null;
  timestamp: number;
}

@Injectable()
export class OgImageService implements OnModuleInit {
  private readonly logger = new Logger(OgImageService.name);
  private readonly cache = new Map<string, CacheEntry>();
  private readonly successTtl = 24 * 60 * 60 * 1000;
  private readonly failTtl = 5 * 60 * 1000;
  private readonly inFlight = new Map<string, Promise<string | null>>();
  private warmupStarted = false;

  constructor(private readonly httpService: HttpService) {}

  onModuleInit() {
    this.logger.log('OgImageService initialized');
  }

  markWarmupStarted(): boolean {
    if (this.warmupStarted) return false;
    this.warmupStarted = true;
    return true;
  }

  getCached(url: string): string | null | undefined {
    const entry = this.cache.get(url);
    if (!entry) return undefined;
    const ttl = entry.url ? this.successTtl : this.failTtl;
    if (Date.now() - entry.timestamp < ttl) {
      return entry.url;
    }
    return undefined;
  }

  getBatchCached(urls: string[]): Map<string, string | null> {
    const result = new Map<string, string | null>();
    for (const url of urls) {
      const cached = this.getCached(url);
      if (cached !== undefined) {
        result.set(url, cached);
      }
    }
    return result;
  }

  async getOgImage(url: string): Promise<string | null> {
    if (!url) return null;

    const cached = this.getCached(url);
    if (cached !== undefined) return cached;

    const inFlight = this.inFlight.get(url);
    if (inFlight) return inFlight;

    const promise = this.fetchWithRetry(url, 5);
    this.inFlight.set(url, promise);
    try {
      const result = await promise;
      this.cache.set(url, { url: result, timestamp: Date.now() });
      return result;
    } finally {
      this.inFlight.delete(url);
    }
  }

  private async fetchWithRetry(
    url: string,
    retries: number,
  ): Promise<string | null> {
    for (let attempt = 0; attempt < retries; attempt++) {
      try {
        if (attempt > 0) {
          await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        }
        const response = await firstValueFrom(
          this.httpService.get(url, {
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
              Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
              'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
              Referer: 'https://mp.weixin.qq.com/',
            },
            timeout: 15000,
            responseType: 'text',
            maxRedirects: 5,
          }),
        );

        const html = response.data;
        if (!html || typeof html !== 'string') continue;

        const ogImage = this.extractCoverImage(html, url);
        if (ogImage) return ogImage;
      } catch (e: any) {
        this.logger.warn(
          `OG fetch attempt ${attempt + 1}/${retries} failed for ${url}: ${e.message}`,
        );
      }
    }
    this.logger.warn(`All ${retries} attempts failed for OG image: ${url}`);
    return null;
  }

  private extractCoverImage(html: string, sourceUrl: string): string | null {
    const patterns: RegExp[] = [
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
      /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
      /var\s+msg_cdn_url\s*=\s*["']([^"']+)["']/i,
      /var\s+cdn_url\s*=\s*["']([^"']+)["']/i,
      /msg_cdn_url\s*=\s*["']([^"']+)["']/i,
    ];

    for (const pattern of patterns) {
      const match = html.match(pattern);
      if (match && match[1] && this.isValidImageUrl(match[1])) {
        return this.resolveUrl(match[1], sourceUrl);
      }
    }

    const bodyImgMatch = html.match(
      /<img[^>]+src=["'](https?:\/\/[^"']*mmbiz[^"']*\/0\?wx_fmt=[^"']+)["']/i,
    );
    if (bodyImgMatch && bodyImgMatch[1]) return bodyImgMatch[1];

    const richMediaMatch = html.match(
      /<img[^>]+class=["'][^"']*rich_media_content[^"']*["'][^>]*src=["'](https?:\/\/[^"']+)["']/i,
    );
    if (richMediaMatch && richMediaMatch[1] && this.isValidImageUrl(richMediaMatch[1])) {
      return richMediaMatch[1];
    }

    const firstImgMatch = html.match(
      /<img[^>]+src=["'](https?:\/\/[^"']+\.(?:jpe?g|png|gif|webp))[^"']*["']/i,
    );
    if (firstImgMatch && firstImgMatch[1]) return firstImgMatch[1];

    return null;
  }

  private resolveUrl(imgUrl: string, baseUrl: string): string {
    if (imgUrl.startsWith('http://') || imgUrl.startsWith('https://')) {
      return imgUrl;
    }
    if (imgUrl.startsWith('//')) {
      return 'https:' + imgUrl;
    }
    try {
      const base = new URL(baseUrl);
      return new URL(imgUrl, base).href;
    } catch {
      return imgUrl;
    }
  }

  private isValidImageUrl(url: string): boolean {
    if (!url || url.startsWith('data:')) return false;
    return /^https?:\/\/.+\.(jpe?g|png|gif|webp|svg)/i.test(url) ||
      url.includes('mmbiz.qpic.cn') ||
      url.includes('wx_fmt=') ||
      /\/0\?wx_fmt=/.test(url) ||
      url.includes('qpic.cn');
  }

  async batchGetOgImages(
    urls: string[],
    concurrency: number = 2,
  ): Promise<Map<string, string | null>> {
    const results = new Map<string, string | null>();
    const uniqueUrls = [...new Set(urls.filter(Boolean))];

    const cached = this.getBatchCached(uniqueUrls);
    for (const [url, imgUrl] of cached) {
      results.set(url, imgUrl);
    }

    const toFetch = uniqueUrls.filter((u: string) => !cached.has(u));
    if (toFetch.length === 0) return results;

    let index = 0;
    const workers = Array.from({ length: Math.min(concurrency, toFetch.length) }, async () => {
      while (index < toFetch.length) {
        const currentIndex = index++;
        const url = toFetch[currentIndex];
        try {
          const img = await this.getOgImage(url);
          results.set(url, img);
        } catch {
          results.set(url, null);
        }
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
    });

    await Promise.all(workers);
    return results;
  }

  getCacheStats(): { total: number; success: number; failed: number } {
    let success = 0;
    let failed = 0;
    for (const entry of this.cache.values()) {
      if (entry.url) success++;
      else failed++;
    }
    return { total: this.cache.size, success, failed };
  }
}
