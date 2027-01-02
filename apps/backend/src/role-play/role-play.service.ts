import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { NotificationRepository } from 'src/repositories/notification.repository';
import { CreateRolePlayDto } from '../DTOs/create-role-play.dto';
import { StarterRepository } from 'src/repositories/starter.repository';
import { RolePlayRepository } from 'src/repositories/role-play.repository';
import { MessageRepository } from 'src/repositories/message.repository';
import { ParticipantRepository } from 'src/repositories/participant.repository';
import { Transactional } from '@nestjs-cls/transactional';
import { UserRepository } from 'src/repositories/user.repository';
import { generateSnowflakeId } from 'src/utils/snowflake.util';
import { NotificationsGateway } from 'src/gateways/notifications/notifications.gateway';

@Injectable()
export class RolePlayService {
  constructor(
    private readonly starterRepository: StarterRepository,
    private readonly rolePlayRepository: RolePlayRepository,
    private readonly messageRepository: MessageRepository,
    private readonly participantRepository: ParticipantRepository,
    private readonly notificationRepository: NotificationRepository,
    private readonly userRepository: UserRepository,
    private readonly notificationsGateway: NotificationsGateway,
  ) {}

  // TODO - will need to handle checking whether the owner blocked the current user
  @Transactional()
  async createNewRolePlay(
    createRolePlayDto: CreateRolePlayDto,
    currUserId: string,
  ) {
    const { starterId, messageContent, messageForm } = createRolePlayDto;

    const starter = await this.starterRepository.getStarterById(starterId);

    if (!starter)
      throw new NotFoundException(`Starter with ID ${starterId} not found`);

    if (starter.owner_id === currUserId)
      throw new BadRequestException(
        'Cannot create a role play with your own starter',
      );

    const exists = await this.rolePlayRepository.checkIfRolePlayExists(
      currUserId,
      starterId,
    );

    const username = await this.userRepository.getUsernameById(currUserId);

    if (exists) {
      const rpChatId = exists.id as string;
      const ownerId = starter.owner_id;

      const message = await this.messageRepository.createMessage({
        id: generateSnowflakeId(),
        chatId: rpChatId,
        senderId: currUserId,
        content: messageContent,
        form: messageForm,
      });

      await this.rolePlayRepository.updateLatestMessage(
        rpChatId,
        message.id as string,
      );

      await this.notificationRepository.createNotification({
        id: generateSnowflakeId(),
        userId: ownerId,
        type: 'starter_response',
        content: `@${username} responded to your starter`,
        read: false,
      });

      // emit to the owner's client that a new notification has been created
      this.notificationsGateway.emitNewNotification(ownerId);

      return rpChatId;
    }

    const rpChatId = generateSnowflakeId() as string;

    await this.rolePlayRepository.createChat({
      id: rpChatId,
      initiatorId: currUserId,
      starterId,
    });

    const message = await this.messageRepository.createMessage({
      id: generateSnowflakeId(),
      chatId: rpChatId,
      senderId: currUserId,
      content: messageContent,
      form: messageForm,
    });

    await this.rolePlayRepository.updateLatestMessage(
      rpChatId,
      message.id as string,
    );

    const ownerId = starter.owner_id;

    for (const uid of [currUserId, ownerId]) {
      await this.participantRepository.createParticipant({
        id: generateSnowflakeId(),
        chatId: rpChatId,
        userId: uid,
        chatIsMuted: false,
        chatIsPinned: false,
      });
    }

    if (!username)
      throw new NotFoundException(`User with ID ${currUserId} not found`);

    await this.notificationRepository.createNotification({
      id: generateSnowflakeId(),
      userId: ownerId,
      type: 'starter_response',
      content: `@${username} responded to your starter`,
      read: false,
    });

    // emit to the owner's client that a new notification has been created
    this.notificationsGateway.emitNewNotification(ownerId);

    return rpChatId;
  }

  async getAllRolePlays(currUserId: string) {
    return this.rolePlayRepository.getAllCurrentUserRolePlays(currUserId);
  }

  async getRolePlayById(rpId: string) {
    return this.rolePlayRepository.getRolePlayById(rpId);
  }
}
