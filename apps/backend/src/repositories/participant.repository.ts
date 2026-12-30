import { Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { participantsTable } from '../schema';
import * as transactional from '@nestjs-cls/transactional';

@Injectable()
export class ParticipantRepository {
  constructor(
    @transactional.InjectTransaction()
    private readonly db: postgresDb.TransactionalDatabase,
  ) {}

  async createParticipant({
    id,
    chatId,
    userId,
    chatIsMuted,
    chatIsPinned,
  }: {
    id: string;
    chatId: string;
    userId: string;
    chatIsMuted?: boolean;
    chatIsPinned?: boolean;
  }) {
    await this.db.insert(participantsTable).values({
      id,
      chat_id: chatId,
      user_id: userId,
      chat_is_muted: chatIsMuted,
      chat_is_pinned: chatIsPinned,
    });
  }
}
