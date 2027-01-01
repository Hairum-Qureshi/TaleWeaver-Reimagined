import {
  Inject,
  Injectable,
  Logger,
  Module,
  OnApplicationShutdown,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from '@neondatabase/serverless';
import { drizzle, type NeonDatabase } from 'drizzle-orm/neon-serverless';
import * as schema from 'src/schema';
import { TransactionalAdapterDrizzleOrm } from '@nestjs-cls/transactional-adapter-drizzle-orm';
import * as transactional from '@nestjs-cls/transactional';
import type * as postgresDb from 'src/providers/postgres-db';

export type Database = NeonDatabase<typeof schema>;
export type TransactionalDatabase = transactional.Transaction<
  TransactionalAdapterDrizzleOrm<postgresDb.Database>
>;

export const NeonDBPoolProvider = {
  provide: 'NeonDBPool',
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const pool = new Pool({
      connectionString: configService.get<string>('NEON_DB_URL')!,
    });

    pool.on('error', (error: Error) => {
      Logger.error(
        'Unexpected error on an idle NeonDB connection',
        error.stack,
        'NeonDBPool',
      );
    });

    return pool;
  },
};

export const NeonDBProvider = {
  provide: 'NeonDBProvider',
  inject: ['NeonDBPool'],
  useFactory: (pool: Pool) => drizzle(pool, { schema }),
};

@Injectable()
class NeonDatabaseLifecycle implements OnApplicationShutdown {
  constructor(@Inject('NeonDBPool') private readonly pool: Pool) {}

  async onApplicationShutdown() {
    await this.pool.end();
  }
}

@Module({
  providers: [NeonDBPoolProvider, NeonDBProvider, NeonDatabaseLifecycle],
  exports: [NeonDBProvider],
})
export class PostgresDatabaseModule {}
