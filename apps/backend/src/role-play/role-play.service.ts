import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { CreateRolePlayDto } from '../DTOs/create-role-play.dto';
import { StarterRepository } from 'src/repositories/starter.repository';
import { RolePlayRepository } from 'src/repositories/role-play.repository';
import SnowflakeId from 'snowflake-id';
import { MessageRepository } from 'src/repositories/message.repository';
import { ParticipantRepository } from 'src/repositories/participant.repository';
import { Transactional } from '@nestjs-cls/transactional';

@Injectable()
export class RolePlayService {
  constructor(
    private readonly starterRepository: StarterRepository,
    private readonly rolePlayRepository: RolePlayRepository,
    private readonly messageRepository: MessageRepository,
    private readonly participantRepository: ParticipantRepository,
  ) {}

  @Transactional()
  async createNewRolePlay(
    createRolePlayDto: CreateRolePlayDto,
    userId: string,
  ) {
    const { starterId, messageContent, messageForm } = createRolePlayDto;

    const starter = await this.starterRepository.getStarterById(starterId);

    if (!starter)
      throw new NotFoundException(`Starter with ID ${starterId} not found`);

    if (starter.owner_id === userId)
      throw new BadRequestException(
        'Cannot create a role play with your own starter',
      );

    const exists = await this.rolePlayRepository.checkIfRolePlayExists(
      userId,
      starterId,
    );

    if (exists) throw new BadRequestException('Role play already exists');

    const snowflake = new SnowflakeId({
      mid: 42,
      offset: (2026 - 1970) * 31536000 * 1000,
    });

    const chatId = snowflake.generate();

    await this.rolePlayRepository.createChat({
      id: chatId,
      initiatorId: userId,
      starterId,
    });

    await this.messageRepository.createMessage({
      id: snowflake.generate(),
      chatId: chatId,
      senderId: userId,
      content: messageContent,
      form: messageForm,
    });

    const ownerId = starter.owner_id;

    for (const id of [userId, ownerId]) {
      await this.participantRepository.createParticipant({
        id: snowflake.generate(),
        chatId,
        userId: id,
        chatIsMuted: false,
        chatIsPinned: false,
      });
    }
  }
}
