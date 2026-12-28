import { Inject, Injectable } from '@nestjs/common';
import * as postgresDb from '../providers/postgres-db';
import { startersTable, charactersTable } from '../schema';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { eq } from 'drizzle-orm';

function serializeStarter<T extends typeof startersTable.$inferSelect>(
  starter: T,
): Omit<T, 'created_at' | 'updated_at'> & {
  created_at: string;
  updated_at: string;
} {
  return {
    ...starter,
    created_at: starter.created_at.toISOString(),
    updated_at: starter.updated_at.toISOString(),
  };
}

@Injectable()
export class StarterRepository {
  constructor(
    @Inject('NeonDBProvider') private readonly db: postgresDb.Database,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async getAllStarters() {
    const starters = await this.db.query.startersTable.findMany({
      orderBy: (starters, { desc }) => [desc(starters.created_at)],
      with: {
        owner: {
          columns: {
            id: true,
            username: true,
            profile_picture: true,
          },
        },
      },
    });
    return starters.map(serializeStarter);
  }

  async getStarterById(id: string) {
    const starter = await this.db.query.startersTable.findFirst({
      where: eq(startersTable.id, id),
      with: {
        owner: {
          columns: {
            id: true,
            username: true,
            profile_picture: true,
          },
        },
      },
    });
    return starter ? serializeStarter(starter) : undefined;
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
  }) {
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

    const starterWithOwner = await this.getStarterById(result.id);

    return starterWithOwner;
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
