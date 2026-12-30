import { Module } from '@nestjs/common';
import { RolePlayController } from './role-play.controller';
import { RolePlayService } from './role-play.service';

@Module({
  controllers: [RolePlayController],
  providers: [RolePlayService],
})
export class RolePlayModule {}
