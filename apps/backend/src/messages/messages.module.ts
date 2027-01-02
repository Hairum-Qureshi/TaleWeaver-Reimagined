import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller';
import { MessagesService } from './messages.service';
import { PostgresDatabaseModule } from 'src/providers/postgres-db';
import { NotificationsGateway } from 'src/gateways/notifications/notifications.gateway';
import { NotificationRepository } from 'src/repositories/notification.repository';
import { MessageRepository } from 'src/repositories/message.repository';

@Module({
  controllers: [MessagesController],
  providers: [
    MessagesService,
    MessageRepository,
    NotificationRepository,
    NotificationsGateway,
  ],
  imports: [PostgresDatabaseModule],
})
export class MessagesModule {}
