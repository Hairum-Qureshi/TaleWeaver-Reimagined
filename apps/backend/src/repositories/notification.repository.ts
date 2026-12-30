import { Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import * as transactional from '@nestjs-cls/transactional';
import { notificationsTable } from 'src/schema';

@Injectable()
export class NotificationRepository {
  constructor(
    @transactional.InjectTransaction()
    private readonly db: postgresDb.TransactionalDatabase,
  ) {}

  async createNotification({
    id,
    userId,
    type,
    content,
    read,
  }: {
    id: string;
    userId: string;
    type: 'starter_response' | 'starter_like' | 'new_follower' | 'new_message';
    content: string;
    read: boolean;
  }) {
    await this.db
      .insert(notificationsTable)
      .values({
        id,
        user_id: userId,
        type,
        content,
        read,
      })
      .returning();
  }
}
