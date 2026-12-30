import {
  Inject,
  Injectable,
  Module,
  OnApplicationShutdown,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from '@neondatabase/serverless';
import { drizzle, type NeonDatabase } from 'drizzle-orm/neon-serverless';
import * as schema from 'src/schema';

export type Database = NeonDatabase<typeof schema>;

export const NeonDBPoolProvider = {
  provide: 'NeonDBPool',
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    return new Pool({
      connectionString: configService.get<string>('NEON_DB_URL')!,
    });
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
