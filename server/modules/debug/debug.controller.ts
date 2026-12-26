import { Controller, Get, Inject, Query, Req, UseGuards } from '@nestjs/common';
import { NeedLogin } from '@lark-apaas/fullstack-nestjs-core';
import { AdminGuard } from '@server/common/admin.guard';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ConnectionsService, MiaodaConnectionsModule } from '@lark-apaas/miaoda-connections-sdk';
import { CapabilityService, DRIZZLE_DATABASE, type PostgresJsDatabase } from '@lark-apaas/fullstack-nestjs-core';
import { Module } from '@nestjs/common';
import * as lark from '@larksuiteoapi/node-sdk';
import { OgImageService } from '../content/og-image.service';
import { ContentModule } from '../content/content.module';
import { HttpModule } from '@nestjs/axios';

const CANDIDATE_NAMES = [
  'feishu',
  'feishu-bitable',
  'lark',
  'bitable',
  'feishu_bitable',
  'doubao-bitable',
  'main-bitable',
  'feishu-app',
  'lark-app',
  'feishu_bitable_main_table_read_3',
  'feishu-bitable-main',
  'feishu_content',
  'doubao_work',
  'doubao-work',
  'doubao_work_content',
  'feishu-connection',
  'lark-connection',
  'default',
  'bitable-main',
  'content-bitable',
];

@NeedLogin()
@UseGuards(AdminGuard)
@Controller('api/debug')
export class DebugController {
  constructor(
    private readonly connections: ConnectionsService,
    @Inject(CapabilityService) private readonly capabilityService: CapabilityService,
    @Inject(DRIZZLE_DATABASE) private readonly db: PostgresJsDatabase,
    private readonly ogImageService: OgImageService,
    private readonly httpService: HttpService,
  ) {}

  @Get('try-connections')
  async tryConnections(): Promise<{ available: string[]; all: Record<string, string> }> {
    const results: Record<string, string> = {};
    const available: string[] = [];
    for (const name of CANDIDATE_NAMES) {
      try {
        const conn = await this.connections.getConnection({ connectionName: name });
        results[name] = `${conn.state} type=${(conn as any).value?.type || 'unknown'}`;
        if (conn.state === 'connected') available.push(name);
      } catch (e: any) {
        results[name] = `error: ${e.message || String(e)}`;
      }
    }
    return { available, all: results };
  }

  private async getFeishuClient(): Promise<{ client: any; ok: boolean; error?: string }> {
    const candidateNames = ['feishu', 'feishu-bitable', 'feishu_bitable_main_table_read_3'];
    for (const name of candidateNames) {
      try {
        const conn = await this.connections.getConnection({ connectionName: name });
        if (conn.state === 'connected' && (conn.value as any)?.type === 'oauth2') {
          const accessToken = (conn.value as any).accessToken;
          const client = new lark.Client({
            appId: 'dummy',
            appSecret: 'dummy',
            appType: lark.AppType.SelfBuild,
            domain: lark.Domain.Feishu,
          });
          (client as any).token = { tenantAccessToken: () => accessToken };
          return { client, ok: true };
        }
      } catch {
        // try next
      }
    }
    return { client: null, ok: false, error: 'no working feishu connection found' };
  }

  @Get('list-fields')
  async listFields(@Query('tableId') tableId: string): Promise<any> {
    const { client, ok, error } = await this.getFeishuClient();
    if (!ok) return { error };
    try {
      const res = await client.bitable.appTableField.list({
        path: { app_token: 'EGs0beQ38a6AhJsWCmCcbQffncg', table_id: tableId || 'tblhdt3XtcyTlwGd' },
        params: { page_size: 100 },
      });
      return res;
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('full-record')
  async fullRecord(@Query('recordId') recordId: string): Promise<any> {
    try {
      const result: any = await this.capabilityService
        .load('feishu_bitable_main_table_read_3')
        .call('getRecord', {
          recordID: recordId || 'reczz28PxQiNohBl',
        });
      return { record: result.record, id: result.id };
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('source-sample')
  async sourceSample(): Promise<any> {
    try {
      const result: any = await this.capabilityService
        .load('feishu_bitable_source_detail_read_3')
        .call('searchRecords', { pageSize: 5 });
      return {
        total: result.total,
        samples: result.records?.map((r: any) => ({
          id: r.id,
          record: r.record,
        })) || [],
      };
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('scan-cover-field')
  async scanCoverField(): Promise<any> {
    try {
      let pageToken: string | undefined;
      const fieldHitCounts: Record<string, number> = {};
      const fieldSamples: Record<string, string> = {};
      let totalRecords = 0;

      do {
        const result: any = await this.capabilityService
          .load('feishu_bitable_main_table_read_3')
          .call('searchRecords', {
            pageToken,
            pageSize: 100,
            filter: {
              conjunction: 'and',
              conditions: [{ fieldName: '审核状态', operator: 'is', value: ['已发布'] }],
            },
          });

        for (const rec of result.records || []) {
          totalRecords++;
          const r = rec.record as Record<string, any>;
          for (const [key, val] of Object.entries(r)) {
            const textVal = typeof val === 'string' ? val : (val && typeof val === 'object' && 'text' in val ? val.text : '');
            if (textVal && /mmbiz\.qpic\.cn/i.test(textVal)) {
              fieldHitCounts[key] = (fieldHitCounts[key] || 0) + 1;
              if (!fieldSamples[key]) fieldSamples[key] = textVal.slice(0, 200);
            }
          }
        }

        pageToken = result.hasMore ? result.pageToken : undefined;
      } while (pageToken);

      return { totalRecords, fieldHitCounts, fieldSamples };
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('scan-doc-field')
  async scanDocField(): Promise<any> {
    try {
      let pageToken: string | undefined;
      const fieldHitCounts: Record<string, number> = {};
      const fieldSamples: Record<string, string> = {};
      let totalRecords = 0;

      do {
        const result: any = await this.capabilityService
          .load('feishu_bitable_main_table_read_3')
          .call('searchRecords', {
            pageToken,
            pageSize: 100,
            filter: {
              conjunction: 'and',
              conditions: [{ fieldName: '审核状态', operator: 'is', value: ['已发布'] }],
            },
          });

        for (const rec of result.records || []) {
          totalRecords++;
          const r = rec.record as Record<string, any>;
          for (const [key, val] of Object.entries(r)) {
            const textVal = typeof val === 'string' ? val : (val && typeof val === 'object' && 'text' in val ? val.text : '');
            if (textVal && /feishu\.cn\/(docx|wiki|doc)/i.test(textVal)) {
              fieldHitCounts[key] = (fieldHitCounts[key] || 0) + 1;
              if (!fieldSamples[key]) fieldSamples[key] = textVal.slice(0, 200);
            }
          }
        }

        pageToken = result.hasMore ? result.pageToken : undefined;
      } while (pageToken);

      return { totalRecords, fieldHitCounts, fieldSamples };
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('search1-sample')
  async search1Sample(): Promise<any> {
    try {
      const result: any = await this.capabilityService
        .load('feishu_bitable_search_records_1')
        .call('searchRecords', {
          pageSize: 2,
          filter: {
            conjunction: 'and',
            conditions: [{ fieldName: '审核状态', operator: 'is', value: ['已发布'] }],
          },
        });
      const samples = (result.records || []).map((r: any) => ({
        id: r.id,
        fieldNames: Object.keys(r.record || {}),
        record: r.record,
      }));
      return { total: result.total, samples };
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('check-cover-field')
  async checkCoverField(): Promise<any> {
    const capabilityService = (this as any).capabilityService as CapabilityService;
    if (!capabilityService) return { error: 'capabilityService not available' };
    try {
      const result: any = await capabilityService
        .load('feishu_bitable_main_table_read_3')
        .call('searchRecords', {
          pageSize: 3,
          filter: {
            conjunction: 'and',
            conditions: [
              { fieldName: '审核状态', operator: 'is', value: ['已发布'] },
            ],
          },
        });
      const samples = result.records?.map((rec: any) => ({
        id: rec.id,
        title: rec.record?.['规范标题']?.text || '(no title)',
        coverRaw: rec.record?.['封面'],
        coverType: typeof rec.record?.['封面'],
        coverKeys: rec.record?.['封面'] ? Object.keys(rec.record['封面']) : null,
        docLinksRaw: rec.record?.['飞书文档链接'],
        likeCountRaw: rec.record?.['应用点赞数'],
        allKeys: rec.record ? Object.keys(rec.record) : [],
      })) || [];
      return { total: result.total, count: samples.length, samples };
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('og-image')
  async ogImage(@Query('url') url: string): Promise<any> {
    try {
      const result = await (this as any).ogImageService.getOgImage(url);
      return { url, ogImage: result };
    } catch (e: any) {
      return { url, error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('raw-html')
  async rawHtml(@Query('url') url: string): Promise<any> {
    const httpService = (this as any).httpService as HttpService | undefined;
    if (!httpService) return { error: 'httpService not injected' };
    try {
      const response = await firstValueFrom(
        httpService.get(url, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.42(0x18002a2a) NetType/WIFI Language/zh_CN',
            Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          },
          timeout: 15000,
          responseType: 'text',
          maxRedirects: 5,
        }),
      );
      const html = response.data || '';
      return {
        url,
        status: response.status,
        length: html.length,
        preview: html.slice(0, 3000),
        hasOgImage: /og:image/i.test(html),
        hasMsgCdn: /msg_cdn_url/i.test(html),
        imgCount: (html.match(/<img[^>]+src=/gi) || []).length,
      };
    } catch (e: any) {
      return { url, error: e.message || String(e), stack: e.stack };
    }
  }

  @Get('me')
  async getMe(@Req() req: any): Promise<{ userId: string; userName: string }> {
    const { userId, userName } = req.userContext || {};
    return {
      userId: userId || '',
      userName: typeof userName === 'string' ? userName : userName?.zh_cn || '',
    };
  }

  @Get('content-stats')
  async contentStats(): Promise<any> {
    const capabilityService = (this as any).capabilityService as CapabilityService;
    try {
      let pageToken: string | undefined;
      const allRecords: any[] = [];

      do {
        const result: any = await capabilityService
          .load('feishu_bitable_main_table_read_3')
          .call('searchRecords', {
            pageToken,
            pageSize: 100,
            filter: {
              conjunction: 'and',
              conditions: [
                { fieldName: '审核状态', operator: 'is', value: ['已发布'] },
              ],
            },
          });

        for (const rec of result.records || []) {
          allRecords.push(rec);
        }
        pageToken = result.hasMore ? result.pageToken : undefined;
      } while (pageToken);

      const categoryCount: Record<string, number> = {};
      const coverSamples: any[] = [];
      const noCoverIds: string[] = [];
      let withCover = 0;

      for (const rec of allRecords) {
        const r = rec.record;
        const cat = r?.['固定分类'] || '未分类';
        categoryCount[cat] = (categoryCount[cat] || 0) + 1;

        const coverRaw = r?.['封面'];
        let coverText = '';
        if (typeof coverRaw === 'string') coverText = coverRaw;
        else if (coverRaw && typeof coverRaw === 'object' && 'text' in coverRaw) coverText = coverRaw.text || '';

        if (coverText) {
          withCover++;
          if (coverSamples.length < 5) {
            coverSamples.push({ id: rec.id, title: r?.['规范标题']?.text, cover: coverText.slice(0, 120) });
          }
        } else {
          noCoverIds.push(rec.id);
        }
      }

      return {
        total: allRecords.length,
        categoryCount,
        coverStats: { withCover, withoutCover: allRecords.length - withCover },
        coverSamples,
        noCoverIds: noCoverIds.slice(0, 10),
        noCoverCount: noCoverIds.length,
      };
    } catch (e: any) {
      return { error: e.message || String(e), stack: e.stack };
    }
  }
}

@Module({
  imports: [MiaodaConnectionsModule.forRoot(), HttpModule, ContentModule],
  controllers: [DebugController],
})
export class DebugModule {}
