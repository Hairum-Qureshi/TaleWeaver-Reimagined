import { Inject, Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { startersTable, charactersTable } from '../schema';
import { Starter } from '@repo/shared-types';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { eq } from 'drizzle-orm';

@Injectable()
export class StarterRepository {
  constructor(
    @Inject('NeonDBProvider') private readonly db: postgresDb.Database,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  //   private async invalidateUserCaches(id: string) {
  //     await Promise.all([
  //       this.cacheManager.del(`user:${id}`),
  //       this.cacheManager.del('users:all'),
  //     ]);
  //   }

  //   async getAllUsers() {
  //     return await this.db.query.usersTable.findMany({
  //       columns: {
  //         password: false,
  //       },
  //       orderBy: (users, { desc }) => [desc(users.createdAt)],
  //     });
  //   }

  async getStarterById(id: string) {
    return await this.db.query.startersTable.findFirst({
      where: eq(startersTable.id, id),
    });
  }

  async findCharacterById(id: string) {
    return await this.db.query.charactersTable.findFirst({
      where: eq(charactersTable.id, id),
    });
  }

  async createStarter(user: {
    id: string;
    content: string;
    characterId: string;
    tags: string[];
    userId: string;
  }): Promise<Starter> {
    const [result] = await this.db
      .insert(startersTable)
      .values({
        id: user.id,
        content: user.content,
        character_id: user.characterId,
        tags: user.tags,
        owner_id: user.userId,
      })
      .returning();

    return result;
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

  //   async deleteUser(id: string): Promise<SafeUser> {
  //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
  //     const { password, ...nonPasswordColumns } = getTableColumns(usersTable);

  //     const [user] = await this.db
  //       .delete(usersTable)
  //       .where(eq(usersTable.id, id))
  //       .returning(nonPasswordColumns);

  //     await this.invalidateUserCaches(id);
  //     return user;
  //   }
}
