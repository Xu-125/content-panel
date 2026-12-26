import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { MiaodaConnectionsModule } from '@lark-apaas/miaoda-connections-sdk';
import { ContentController } from './content.controller';
import { ContentService } from './content.service';
import { AdminService } from './admin.service';
import { OgImageService } from './og-image.service';

@Module({
  imports: [HttpModule, MiaodaConnectionsModule.forRoot()],
  controllers: [ContentController],
  providers: [ContentService, AdminService, OgImageService],
  exports: [OgImageService, AdminService],
})
export class ContentModule {}
