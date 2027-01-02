import { Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { messagesTable } from '../schema';
import * as transactional from '@nestjs-cls/transactional';

@Injectable()
export class MessageRepository {
  constructor(
    @transactional.InjectTransaction()
    private readonly db: postgresDb.TransactionalDatabase,
  ) {}

  async createMessage({
    id,
    chatId,
    senderId,
    content,
    form,
    isPinned,
    replyToMessageId,
  }: {
    id: string;
    chatId: string;
    senderId: string;
    content: string;
    form: 'OOC' | 'IC';
    isPinned?: boolean;
    replyToMessageId?: string;
  }) {
    const [message] = await this.db
      .insert(messagesTable)
      .values({
        id,
        chat_id: chatId,
        sender_id: senderId,
        content,
        form,
        is_pinned: isPinned ?? false,
        reply_to_msg_id: replyToMessageId ?? null,
      })
      .returning({ id: messagesTable.id });

    return message.id;
  }
}
