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
    latestMessageId,
    starterId,
  }: {
    id: string;
    initiatorId: string;
    latestMessageId: string;
    starterId: string;
  }) {
    await this.db.insert(chatsTable).values({
      id,
      starter_id: starterId,
      latest_message_id: latestMessageId,
      initiator_id: initiatorId,
    });
  }

  async getAllCurrentUserRolePlays(currUserId: string) {
    return await this.db.query.participantsTable.findMany({
      where: eq(participantsTable.user_id, currUserId),
      with: {
        chat: {
          with: {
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

  //   async updateStarter(id: string, updateData: Partial<Starter>): Promise<SafeStarter> {
  //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //     const { password, ...nonPasswordColumns } = getTableColumns(usersTable);

  //     const [user] = await this.db
  //       .update(usersTable)
  //       .set({
  //         username: updateData.username,
  //         first_name: updateData.firstName,
  //         last_name: updateData.lastName,
  //         email: updateData.email,
  //         activity_status: updateData.activity_status,
  //         provider: updateData.provider,
  //         followers_count: updateData.followers_count,
  //         following_count: updateData.following_count,
  //         biography: updateData.biography,
  //         timezone: updateData.timezone,
  //         age: updateData.age,
  //         provider_id: updateData.provider_id,
  //         activity_status_text: updateData.activity_status_text,
  //         gender: updateData.gender,
  //         profile_picture: updateData.profilePicture,
  //         updatedAt: new Date(),
  //       })
  //       .where(eq(usersTable.id, id))
  //       .returning(nonPasswordColumns);

  //     await this.invalidateUserCaches(id);
  //     return user;
  //   }
}
