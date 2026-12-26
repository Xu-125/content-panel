import { BadRequestException, Inject, Logger, NotFoundException } from '@nestjs/common';
import { DRIZZLE_DATABASE, type PostgresJsDatabase, CapabilityService } from '@lark-apaas/fullstack-nestjs-core';
import { eq, and, or, desc, sql, inArray, ilike } from 'drizzle-orm';
import { content, contentLike, submission } from '../../database/schema';
import { AdminService } from './admin.service';
import type {
  ContentCategory,
  ContentItem,
  ContentListResponse,
  LikeToggleResponse,
  SubmissionCreateRequest,
  SubmissionCreateResponse,
  SocialLink,
  DocLink,
  ContentAdminUpdateRequest,
  ContentAdminUpdateResponse,
  AdminStatusResponse,
} from '@shared/api.interface';

export class ContentService {
  private readonly logger = new Logger(ContentService.name);

  constructor(
    @Inject(DRIZZLE_DATABASE) private readonly db: PostgresJsDatabase,
    @Inject(CapabilityService) private readonly capabilityService: CapabilityService,
    private readonly adminService: AdminService,
  ) {}

  async getAdminStatus(userId: string): Promise<AdminStatusResponse> {
    const isAdmin = await this.adminService.isAdmin(userId);
    return { isAdmin };
  }

  async list(
    category?: ContentCategory,
    keyword?: string,
    userId?: string,
    mediaType?: string,
  ): Promise<ContentListResponse> {
    const conditions = [];
    if (category) conditions.push(sql`${content.category} @> ${JSON.stringify([category])}::jsonb`);
    if (mediaType && mediaType !== 'all') conditions.push(eq(content.mediaType, mediaType));
    if (keyword) {
      const kw = `%${keyword}%`;
      conditions.push(or(
        ilike(content.title, kw),
        ilike(content.summary, kw),
      ));
    }

    const query = conditions.length > 0
      ? this.db.select().from(content).where(and(...conditions)).orderBy(desc(content.publishDate)).limit(100)
      : this.db.select().from(content).orderBy(desc(content.publishDate)).limit(100);

    const rows = await query;

    let likedSet = new Set<string>();
    let likeCountMap = new Map<string, number>();
    if (userId && rows.length > 0) {
      const ids = rows.map((row) => row.id);
      const likeRows = await this.db
        .select({ contentId: contentLike.contentId })
        .from(contentLike)
        .where(inArray(contentLike.contentId, ids));
      likedSet = new Set(likeRows.map((r) => r.contentId));

      const countRows = await this.db
        .select({
          contentId: contentLike.contentId,
          cnt: sql<number>`count(*)`,
        })
        .from(contentLike)
        .where(inArray(contentLike.contentId, ids))
        .groupBy(contentLike.contentId);
      for (const row of countRows) {
        likeCountMap.set(row.contentId, Number(row.cnt));
      }
    }

    const items: ContentItem[] = rows.map((row) => ({
      id: row.id,
      title: row.title,
      summary: row.summary,
      categories: (row.category as unknown as ContentCategory[]) || [],
      coverUrl: row.coverUrl,
      socialLinks: row.socialLinks as SocialLink[],
      docLinks: row.docLinks as DocLink[],
      publishDate: String(row.publishDate),
      likeCount: row.likeCount + (likeCountMap.get(row.id) || 0),
      liked: likedSet.has(row.id),
      mediaType: (row as any).mediaType as 'image' | 'video',
    }));

    return { items };
  }

  async adminList(
    keyword?: string,
    category?: ContentCategory,
  ): Promise<{ items: ContentItem[] }> {
    const conditions = [];
    if (category) conditions.push(sql`${content.category} @> ${JSON.stringify([category])}::jsonb`);
    if (keyword) {
      const kw = `%${keyword}%`;
      conditions.push(or(
        ilike(content.title, kw),
        ilike(content.summary, kw),
      ));
    }
    const query = conditions.length > 0
      ? this.db.select().from(content).where(and(...conditions)).orderBy(desc(content.publishDate)).limit(200)
      : this.db.select().from(content).orderBy(desc(content.publishDate)).limit(200);
    const rows = await query;
    const items: ContentItem[] = rows.map((row) => ({
      id: row.id,
      title: row.title,
      summary: row.summary,
      categories: (row.category as unknown as ContentCategory[]) || [],
      coverUrl: row.coverUrl,
      socialLinks: row.socialLinks as SocialLink[],
      docLinks: row.docLinks as DocLink[],
      publishDate: String(row.publishDate),
      likeCount: row.likeCount,
      liked: false,
      mediaType: (row as any).mediaType as 'image' | 'video',
    }));
    return { items };
  }

  async adminUpdate(
    id: string,
    dto: ContentAdminUpdateRequest,
  ): Promise<ContentAdminUpdateResponse> {
    const patch: Partial<typeof content.$inferInsert> = {};
    if (dto.title !== undefined) patch.title = dto.title;
    if (dto.categories !== undefined) patch.category = dto.categories as any;
    if (dto.docLinks !== undefined) patch.docLinks = dto.docLinks as any;
    if (dto.mediaType !== undefined) patch.mediaType = dto.mediaType;

    if (Object.keys(patch).length === 0) {
      throw new BadRequestException('未提供可更新字段');
    }

    const updated = await this.db.update(content)
      .set(patch)
      .where(eq(content.id, id))
      .returning({ id: content.id, title: content.title, category: content.category, docLinks: content.docLinks, mediaType: content.mediaType });

    if (updated.length === 0) {
      throw new NotFoundException('内容不存在');
    }

    const row = updated[0];
    return {
      id: row.id,
      title: row.title,
      categories: (row.category as unknown as ContentCategory[]) || [],
      docLinks: row.docLinks as DocLink[],
      mediaType: row.mediaType as 'image' | 'video',
    };
  }

  async migrateFromBitable(): Promise<{ migrated: number }> {
    const MAIN_TABLE_PLUGIN_ID = 'feishu_bitable_main_table_read_5';
    const CATEGORY_MAP: Record<string, ContentCategory> = {
      '产品更新': 'product',
      '使用教程': 'tutorial',
      '客户用例': 'customer',
      'KOL 分享': 'kol',
      '职业用法': 'career',
      '其他': 'other',
    };

    const extractText = (v: unknown): string => {
      if (!v) return '';
      if (typeof v === 'string') return v;
      if (typeof v === 'object' && v !== null && 'text' in v) {
        return String((v as { text: string }).text || '');
      }
      return '';
    };

    const extractCoverUrl = (v: unknown): string => {
      if (!v) return '';
      if (typeof v === 'object' && v !== null && 'link' in v) {
        const link = String((v as { link?: string }).link || '');
        if (link && /^https?:\/\//i.test(link)) return link;
      }
      const text = extractText(v);
      if (!text) return '';
      const parenMatch = text.match(/\((https?:\/\/[^)]+)\)/);
      if (parenMatch) return parenMatch[1];
      const bareMatch = text.match(/https?:\/\/[^\s\]\)]+/i);
      return bareMatch ? bareMatch[1] : '';
    };

    const mapCategory = (v: unknown): ContentCategory => {
      if (!v || typeof v !== 'string') return 'other';
      return CATEGORY_MAP[v] || 'other';
    };

    const extractUrls = (v: unknown): string[] => {
      const text = extractText(v);
      if (!text) return [];
      const matches = text.match(/https?:\/\/[^\s<>"']+/gi);
      return matches ? [...new Set(matches.map((u: string) => u.trim()))] : [];
    };

    const formatDate = (ms: unknown): string => {
      if (typeof ms !== 'number' || !ms) return new Date().toISOString().slice(0, 10);
      const d = new Date(ms);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };

    const SOCIAL_PATTERNS: Array<[RegExp, string]> = [
      [/mp\.weixin\.qq\.com|weixin\.qq\.com/i, '微信公众号'],
      [/douyin\.com/i, '抖音'],
      [/xiaohongshu\.com|xhslink/i, '小红书'],
      [/github\.com/i, 'GitHub'],
      [/bilibili|b23\.tv/i, 'B站'],
      [/zhihu/i, '知乎'],
      [/weibo/i, '微博'],
    ];
    const guessPlatform = (url: string): string => {
      for (const [pattern, name] of SOCIAL_PATTERNS) {
        if (pattern.test(url)) return name;
      }
      return '社交平台';
    };

    const allRecords: Array<{ id: string; record: Record<string, unknown> }> = [];
    let pageToken: string | undefined;
    do {
      const result = (await this.capabilityService
        .load(MAIN_TABLE_PLUGIN_ID)
        .call('searchRecords', {
          pageToken,
          pageSize: 100,
          filter: {
            conjunction: 'and',
            conditions: [{ fieldName: '审核状态', operator: 'is', value: ['已发布'] }],
          },
          sort: [{ fieldName: '发布日期', desc: true }],
        })) as { records: Array<{ id: string; record: Record<string, unknown> }>; hasMore: boolean; pageToken?: string };

      for (const rec of result.records) allRecords.push(rec);
      pageToken = result.hasMore ? (result.pageToken as string | undefined) : undefined;
    } while (pageToken);

    this.logger.log(`Fetched ${allRecords.length} records from bitable`);

    const values = allRecords.map((rec) => {
      const r = rec.record;
      const title = extractText(r['规范标题']);
      const summary = extractText(r['摘要']);
      const category = mapCategory(r['固定分类']);
      const coverUrl = extractCoverUrl(r['封面']);
      const publishDate = formatDate(r['发布日期']);
      const socialUrls = extractUrls(r['社交链接']);
      const docUrls = extractUrls(r['飞书文档链接']);
      const baseLikeCount = typeof r['应用点赞数'] === 'number' ? r['应用点赞数'] : 0;

      const socialLinks = socialUrls.map((url: string) => ({ platform: guessPlatform(url), url }));
      const docLinks = docUrls.map((url: string) => ({ title: '飞书文档', url }));

      return {
        id: rec.id,
        title,
        summary,
        category,
        coverUrl,
        socialLinks: JSON.stringify(socialLinks),
        docLinks: JSON.stringify(docLinks),
        publishDate,
        likeCount: baseLikeCount,
      };
    });

    await this.db.transaction(async (tx) => {
      await tx.delete(content);
      for (const v of values) {
        await tx.insert(content).values({
          title: v.title,
          summary: v.summary,
          category: v.category,
          coverUrl: v.coverUrl,
          socialLinks: JSON.parse(v.socialLinks) as any,
          docLinks: JSON.parse(v.docLinks) as any,
          publishDate: v.publishDate,
          likeCount: v.likeCount,
        });
      }
    });

    this.logger.log(`Migrated ${values.length} records to content table`);
    return { migrated: values.length };
  }

  async toggleLike(id: string, userId: string): Promise<LikeToggleResponse> {
    const existing = await this.db
      .select({ id: contentLike.id })
      .from(contentLike)
      .where(and(eq(contentLike.contentId, id), eq(contentLike.userId, userId)))
      .limit(1);

    let liked: boolean;
    if (existing.length > 0) {
      await this.db
        .delete(contentLike)
        .where(and(eq(contentLike.contentId, id), eq(contentLike.userId, userId)));
      liked = false;
    } else {
      await this.db.insert(contentLike).values({ contentId: id, userId });
      liked = true;
    }

    const countResult = await this.db
      .select({ cnt: sql<number>`count(*)` })
      .from(contentLike)
      .where(eq(contentLike.contentId, id));

    const dbLikeCount = Number(countResult[0]?.cnt ?? 0);

    return {
      liked,
      likeCount: dbLikeCount,
    };
  }

  async createSubmission(
    dto: SubmissionCreateRequest,
    userId?: string,
  ): Promise<SubmissionCreateResponse> {
    if (dto.submitType !== 'document' && dto.submitType !== 'interview') {
      throw new BadRequestException('提交类型不合法');
    }

    const docUrl = dto.docUrl?.trim() || '';
    const docUploadUrl = dto.docUploadUrl?.trim() || '';
    const practiceText = dto.practiceText?.trim() || '';
    const contactInfo = dto.contactInfo?.trim() || '';

    if (dto.submitType === 'document' && !docUrl && !docUploadUrl) {
      throw new BadRequestException('请上传文档或粘贴文档链接');
    }
    if (dto.submitType === 'interview' && !practiceText) {
      throw new BadRequestException('请填写想分享的实践');
    }

    const docLinks: DocLink[] = [];
    if (docUrl) docLinks.push({ title: '分享文档', url: docUrl });
    if (docUploadUrl) docLinks.push({ title: '上传文档', url: docUploadUrl });

    const summary =
      dto.submitType === 'document'
        ? contactInfo
          ? `联系方式：${contactInfo}`
          : ''
        : contactInfo
          ? `${practiceText}\n联系方式：${contactInfo}`
          : practiceText;

    const title =
      dto.submitType === 'document'
        ? docLinks[0]?.url?.slice(0, 80) || '文档分享'
        : practiceText.slice(0, 80) || '实践分享';

    const result = await this.db
      .insert(submission)
      .values({
        submitType: dto.submitType,
        title,
        summary,
        category: 'other',
        coverUrl: '',
        socialLinks: [],
        docLinks,
        status: 'pending',
        createdBy: userId,
      })
      .returning({ id: submission.id, status: submission.status });

    return {
      id: result[0].id,
      status: result[0].status,
    };
  }
}
