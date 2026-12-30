import { Inject, Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { usersTable } from '../schema';
import { eq } from 'drizzle-orm';
import { UserPayload } from '@repo/shared-types';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class UserRepository {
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

  async findUserByEmail(email: string) {
    return await this.db.query.usersTable.findFirst({
      where: eq(usersTable.email, email),
    });
  }

  async getUsernameById(userId: string) {
    return (
      (
        await this.db.query.usersTable.findFirst({
          where: eq(usersTable.id, userId),
          columns: {
            username: true,
          },
        })
      )?.username ?? undefined
    );
  }

  async getCachedUserById(id: string): Promise<UserPayload | undefined> {
    const key = `user:${id}`;
    const cachedUser = await this.cacheManager.get<UserPayload>(key);
    if (cachedUser != null) return cachedUser;

    const user = await this.getUserById(id);
    if (user) await this.cacheManager.set(key, user, 30 * 60 * 1000);
    return user;
  }

  async getUserById(id: string): Promise<UserPayload | undefined> {
    return await this.db.query.usersTable.findFirst({
      where: eq(usersTable.id, id),
    });
  }

  async createUser(user: {
    id: string;
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    profile_picture: string | null;
    provider: 'google' | 'discord';
    timezone: string;
    provider_id: string;
  }): Promise<UserPayload> {
    const [result] = await this.db
      .insert(usersTable)
      .values({
        id: user.id,
        username: user.username,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        profile_picture: user.profile_picture,
        provider: user.provider,
        timezone: user.timezone,
        provider_id: user.provider_id,
      })
      .returning();

    await this.cacheManager.del('users:all');
    return result;
  }

  //   async updateUser(id: string, updateData: Partial<User>): Promise<SafeUser> {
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
