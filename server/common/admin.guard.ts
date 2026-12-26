import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { AdminService } from '@server/modules/content/admin.service';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly adminService: AdminService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const userId = req?.userContext?.userId;

    if (!userId) {
      throw new UnauthorizedException('未登录');
    }

    const isAdmin = await this.adminService.isAdmin(userId);
    if (!isAdmin) {
      throw new ForbiddenException('无管理员权限');
    }

    return true;
  }
}
