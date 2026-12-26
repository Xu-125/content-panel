import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { AuthNPaasService } from '@lark-apaas/fullstack-nestjs-core';
import { ConnectionsService } from '@lark-apaas/miaoda-connections-sdk';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ADMIN_CONFIG } from '@server/config/admin.config';

interface AdminCacheEntry {
  isAdmin: boolean;
  expiresAt: number;
}

const CACHE_TTL_MS = 60 * 60 * 1000;
const FEISHU_CONNECTION_CANDIDATES = [
  'feishu',
  'feishu-bitable',
  'feishu_bitable',
  'feishu_bitable_main_table_read_3',
  'feishu-connection',
  'default',
];

@Injectable()
export class AdminService implements OnModuleInit {
  private readonly logger = new Logger(AdminService.name);
  private readonly cache = new Map<string, AdminCacheEntry>();
  private adminUserIds: string[] = [];
  private adminEmails: string[] = [];
  private feishuConnectionName: string | null = null;

  constructor(
    private readonly authnPaasService: AuthNPaasService,
    private readonly connectionsService: ConnectionsService,
    private readonly httpService: HttpService,
  ) {}

  onModuleInit(): void {
    const envIds = (process.env.ADMIN_USER_IDS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const envEmails = (process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    this.adminUserIds = [...new Set([...envIds, ...ADMIN_CONFIG.adminUserIds])];
    this.adminEmails = [
      ...new Set([...envEmails, ...ADMIN_CONFIG.adminEmails.map((e) => e.toLowerCase())]),
    ];
  }

  private async resolveFeishuConnection(): Promise<string | null> {
    if (this.feishuConnectionName !== null) {
      return this.feishuConnectionName;
    }
    for (const name of FEISHU_CONNECTION_CANDIDATES) {
      try {
        const conn = await this.connectionsService.getConnection({ connectionName: name });
        if (conn.state === 'connected' && (conn as any).value?.type === 'oauth2') {
          this.feishuConnectionName = name;
          this.logger.log(`Resolved feishu connection: ${name}`);
          return name;
        }
      } catch {
        // try next
      }
    }
    this.feishuConnectionName = '';
    this.logger.warn('No feishu oauth2 connection found for email admin check');
    return null;
  }

  private async getFeishuAccessToken(): Promise<string | null> {
    const name = await this.resolveFeishuConnection();
    if (!name) return null;
    try {
      const conn = await this.connectionsService.getConnection({ connectionName: name });
      const token = (conn as any).value?.accessToken;
      return token || null;
    } catch (e) {
      this.logger.error('Failed to get feishu access token', e);
      return null;
    }
  }

  private async getUserEmailByFeishuUserId(feishuUserId: string): Promise<string | null> {
    const accessToken = await this.getFeishuAccessToken();
    if (!accessToken) return null;

    try {
      const resp = await firstValueFrom(
        this.httpService.get(
          `https://open.feishu.cn/open-apis/contact/v3/users/${feishuUserId}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
            params: {
              user_id_type: 'user_id',
            },
            timeout: 5000,
          },
        ),
      );

      const user = resp.data?.data?.user;
      const email = user?.enterprise_email || user?.email;
      return email ? String(email).toLowerCase() : null;
    } catch (e: any) {
      this.logger.warn(
        `Failed to fetch feishu user email: ${e.response?.data?.msg || e.message}`,
      );
      return null;
    }
  }

  private getCached(userId: string): boolean | undefined {
    const entry = this.cache.get(userId);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(userId);
      return undefined;
    }
    return entry.isAdmin;
  }

  private setCached(userId: string, isAdmin: boolean): void {
    this.cache.set(userId, {
      isAdmin,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
  }

  async isAdmin(userId: string): Promise<boolean> {
    if (!userId) return false;

    const cached = this.getCached(userId);
    if (cached !== undefined) return cached;

    if (this.adminUserIds.includes(userId)) {
      this.setCached(userId, true);
      return true;
    }

    if (this.adminEmails.length > 0) {
      try {
        const feishuUserId = await this.authnPaasService.getCurrentUserLarkUserId();
        if (feishuUserId) {
          const email = await this.getUserEmailByFeishuUserId(feishuUserId);
          if (email && this.adminEmails.includes(email)) {
            this.setCached(userId, true);
            return true;
          }
        }
      } catch (e) {
        this.logger.warn('Email-based admin check failed', e);
      }
    }

    this.setCached(userId, false);
    return false;
  }

  getAdminStatusSync(userId: string): boolean {
    if (!userId) return false;
    if (this.adminUserIds.includes(userId)) return true;
    const cached = this.getCached(userId);
    return cached === true;
  }
}
