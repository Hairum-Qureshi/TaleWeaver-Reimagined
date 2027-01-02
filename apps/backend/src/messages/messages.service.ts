import { Injectable } from '@nestjs/common';
import { MessageRepository } from 'src/repositories/message.repository';
import { NotificationRepository } from 'src/repositories/notification.repository';
import { NotificationsGateway } from 'src/gateways/notifications/notifications.gateway';

@Injectable()
export class MessagesService {
  constructor(
    private readonly messageRepository: MessageRepository,
    private readonly notificationRepository: NotificationRepository,
    private readonly notificationsGateway: NotificationsGateway,
  ) {}
}
