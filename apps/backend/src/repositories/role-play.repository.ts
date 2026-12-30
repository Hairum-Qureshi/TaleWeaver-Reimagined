import { Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { chatsTable } from '../schema';
import { eq, and } from 'drizzle-orm';
import * as transactional from '@nestjs-cls/transactional';
import { TransactionalAdapterDrizzleOrm } from '@nestjs-cls/transactional-adapter-drizzle-orm';

@Injectable()
export class RolePlayRepository {
  constructor(
    @transactional.InjectTransaction()
    private readonly db: transactional.Transaction<
      TransactionalAdapterDrizzleOrm<postgresDb.Database>
    >,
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

  async getChatById(id: string) {
    const chat = await this.db.query.chatsTable.findFirst({
      where: eq(chatsTable.id, id),
      with: {
        owner: {
          columns: {
            id: true,
            username: true,
            profile_picture: true,
            user_status: true,
          },
        },
      },
    });
    return chat;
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
