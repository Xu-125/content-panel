import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { NeedLogin } from '@lark-apaas/fullstack-nestjs-core';
import type { Request } from 'express';
import { ContentService } from './content.service';
import { AdminGuard } from '@server/common/admin.guard';
import type {
  ContentCategory,
  ContentListResponse,
  LikeToggleResponse,
  SubmissionCreateRequest,
  SubmissionCreateResponse,
  ContentAdminUpdateRequest,
  ContentAdminUpdateResponse,
  AdminStatusResponse,
} from '@shared/api.interface';

@Controller('api/content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get()
  async list(
    @Query('category') category?: string,
    @Query('keyword') keyword?: string,
    @Query('mediaType') mediaType?: string,
    @Req() req?: Request,
  ): Promise<ContentListResponse> {
    const userId = req?.userContext?.userId;
    const cat = category && category !== 'all'
      ? (category as ContentCategory)
      : undefined;
    return this.contentService.list(cat, keyword, userId, mediaType);
  }

  @NeedLogin()
  @Patch(':id/like')
  async toggleLike(
    @Param('id') id: string,
    @Req() req: Request,
  ): Promise<LikeToggleResponse> {
    const { userId } = req.userContext;
    return this.contentService.toggleLike(id, userId);
  }

  @NeedLogin()
  @UseGuards(AdminGuard)
  @Get('admin')
  async adminList(
    @Query('keyword') keyword?: string,
    @Query('category') category?: string,
  ): Promise<ContentListResponse> {
    const cat = category && category !== 'all'
      ? (category as ContentCategory)
      : undefined;
    return this.contentService.adminList(keyword, cat);
  }

  @NeedLogin()
  @UseGuards(AdminGuard)
  @Patch('admin/:id')
  async adminUpdate(
    @Param('id') id: string,
    @Body() dto: ContentAdminUpdateRequest,
  ): Promise<ContentAdminUpdateResponse> {
    return this.contentService.adminUpdate(id, dto);
  }

  @Get('admin/me')
  async getAdminStatus(@Req() req: Request): Promise<AdminStatusResponse> {
    const userId = req?.userContext?.userId;
    if (!userId) {
      return { isAdmin: false };
    }
    return this.contentService.getAdminStatus(userId);
  }

  @NeedLogin()
  @UseGuards(AdminGuard)
  @Post('admin/migrate')
  async migrateFromBitable(): Promise<{ migrated: number }> {
    return this.contentService.migrateFromBitable();
  }

  @Post('submissions')
  async createSubmission(
    @Body() dto: SubmissionCreateRequest,
    @Req() req: Request,
  ): Promise<SubmissionCreateResponse> {
    const userId = req?.userContext?.userId;
    return this.contentService.createSubmission(dto, userId);
  }
}
