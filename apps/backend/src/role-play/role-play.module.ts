import { Module } from '@nestjs/common';
import { PostgresDatabaseModule } from 'src/providers/postgres-db';
import { RolePlayController } from './role-play.controller';
import { RolePlayService } from './role-play.service';
import { StarterRepository } from '../repositories/starter.repository';
import { RolePlayRepository } from 'src/repositories/role-play.repository';
import { MessageRepository } from 'src/repositories/message.repository';
import { ParticipantRepository } from 'src/repositories/participant.repository';
import { NotificationRepository } from 'src/repositories/notification.repository';
import { UserRepository } from 'src/repositories/user.repository';
import { NotificationsGateway } from 'src/gateways/notifications/notifications.gateway';

@Module({
  imports: [PostgresDatabaseModule],
  controllers: [RolePlayController],
  providers: [
    RolePlayService,
    StarterRepository,
    RolePlayRepository,
    MessageRepository,
    ParticipantRepository,
    NotificationRepository,
    UserRepository,
    NotificationsGateway,
  ],
})
export class RolePlayModule {}
