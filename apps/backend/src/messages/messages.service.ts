import { Injectable } from '@nestjs/common';
import { MessageRepository } from 'src/repositories/message.repository';
import { NotificationRepository } from 'src/repositories/notification.repository';
import { RolePlayRepository } from 'src/repositories/role-play.repository';
import { NotificationsGateway } from 'src/gateways/notifications/notifications.gateway';
import { CreateMessageDto } from 'src/DTOs/create-message.dto';
import { generateSnowflakeId } from 'src/utils/snowflake.util';

@Injectable()
export class MessagesService {
  constructor(
    private readonly messageRepository: MessageRepository,
    private readonly rolePlayRepository: RolePlayRepository,
    private readonly notificationRepository: NotificationRepository,
    private readonly notificationsGateway: NotificationsGateway,
  ) {}

  async createMessage(
    rpId: string,
    createMessageDto: CreateMessageDto,
    userId: string,
  ) {
    const messageId = generateSnowflakeId();
    const message = await this.messageRepository.createMessage({
      id: messageId,
      chatId: rpId,
      senderId: userId,
      content: createMessageDto.content,
      form: createMessageDto.form,
      isPinned: createMessageDto.isPinned,
      replyToMessageId: createMessageDto.replyToMessageId,
    });

    await this.rolePlayRepository.updateLatestMessage(
      rpId,
      messageId as string,
    );

    return message;
  }
}
