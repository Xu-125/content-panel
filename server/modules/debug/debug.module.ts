import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { DebugController } from './debug.controller';
import { ContentModule } from '../content/content.module';

@Module({
  imports: [HttpModule, ContentModule],
  controllers: [DebugController],
})
export class DebugModule {}
