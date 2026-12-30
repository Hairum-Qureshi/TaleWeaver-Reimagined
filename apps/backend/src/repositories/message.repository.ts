import { Inject, Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { messagesTable } from '../schema';

@Injectable()
export class MessageRepository {
  constructor(
    @Inject('NeonDBProvider') private readonly db: postgresDb.Database,
  ) {}

  async createMessage({
    id,
    chatId,
    senderId,
    content,
  }: {
    id: string;
    chatId: string;
    senderId: string;
    content: string;
  }) {
    const [message] = await this.db
      .insert(messagesTable)
      .values({
        id,
        chat_id: chatId,
        sender_id: senderId,
        content,
      })
      .returning();
    return message;
  }
}
