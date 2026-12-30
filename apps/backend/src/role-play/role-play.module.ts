import { Module } from '@nestjs/common';
import { NeonDBProvider } from 'src/providers/postgres-db';
import { RolePlayController } from './role-play.controller';
import { RolePlayService } from './role-play.service';
import { StarterRepository } from '../repositories/starter.repository';
import { RolePlayRepository } from 'src/repositories/role-play.repository';
import { MessageRepository } from 'src/repositories/message.repository';

@Module({
  controllers: [RolePlayController],
  providers: [
    RolePlayService,
    StarterRepository,
    RolePlayRepository,
    MessageRepository,
    NeonDBProvider,
  ],
})
export class RolePlayModule {}
