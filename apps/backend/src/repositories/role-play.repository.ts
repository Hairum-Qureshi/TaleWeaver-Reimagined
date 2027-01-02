import { Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { chatsTable, participantsTable } from '../schema';
import { eq, and, ne } from 'drizzle-orm';
import * as transactional from '@nestjs-cls/transactional';

@Injectable()
export class RolePlayRepository {
  constructor(
    @transactional.InjectTransaction()
    private readonly db: postgresDb.TransactionalDatabase,
  ) {}

  async checkIfRolePlayExists(currUserId: string, starterId: string) {
    const rolePlay = await this.db.query.chatsTable.findFirst({
      where: and(
        eq(chatsTable.initiator_id, currUserId),
        eq(chatsTable.starter_id, starterId),
      ),
    });

    return rolePlay;
  }

  async createChat({
    id,
    initiatorId,
    starterId,
  }: {
    id: string;
    initiatorId: string;
    starterId: string;
  }) {
    await this.db.insert(chatsTable).values({
      id,
      starter_id: starterId,
      initiator_id: initiatorId,
    });
  }

  async getAllCurrentUserRolePlays(currUserId: string) {
    return await this.db.query.participantsTable.findMany({
      where: eq(participantsTable.user_id, currUserId),
      with: {
        chat: {
          with: {
            latest_message: {
              columns: {
                id: true,
                content: true,
                form: true,
                created_at: true,
                updated_at: true,
              },
            },
            participants: {
              where: ne(participantsTable.user_id, currUserId),
              with: {
                user: {
                  columns: {
                    id: true,
                    username: true,
                    profile_picture: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async updateLatestMessage(chatId: string, messageId: string) {
    await this.db
      .update(chatsTable)
      .set({ latest_message_id: messageId })
      .where(eq(chatsTable.id, chatId));
  }

  async getRolePlayById(rpId: string) {
    return await this.db.query.chatsTable.findFirst({
      columns: {
        latest_message_id: false,
        starter_id: false,
        initiator_id: false,
      },
      where: eq(chatsTable.id, rpId),
      with: {
        starter: {
          with: {
            owner: {
              columns: {
                id: true,
                username: true,
                profile_picture: true,
                timezone: true,
              },
            },
          },
        },
        participants: {
          with: {
            user: {
              columns: {
                id: true,
                username: true,
                profile_picture: true,
                activity_status: true,
              },
            },
          },
        },
        messages: {
          with: {
            sender: {
              columns: {
                id: true,
                username: true,
                profile_picture: true,
                timezone: true,
              },
            },
          },
        },
      },
    });
  }
}
