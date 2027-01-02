import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { CacheConfig } from './config/cache-config';
import { StartersModule as GatewaysStartersModule } from './gateways/starters/starters.module';
import { NotificationsModule as GatewaysNotificationsModule } from './gateways/notifications/notifications.module';
import { ConnectionModule } from './gateways/connection.module';
import { StartersModule } from './starters/starters.module';
import { RolePlayModule } from './role-play/role-play.module';
import { ClsModule } from 'nestjs-cls';
import { ClsPluginTransactional } from '@nestjs-cls/transactional';
import { TransactionalAdapterDrizzleOrm } from '@nestjs-cls/transactional-adapter-drizzle-orm';
import { PostgresDatabaseModule } from './providers/postgres-db';
import { MessagesModule } from './messages/messages.module';

@Module({
  imports: [
    AuthModule,
    PostgresDatabaseModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CacheModule.registerAsync({ ...CacheConfig, isGlobal: true }),
    ConnectionModule,
    StartersModule,
    GatewaysStartersModule,
    GatewaysNotificationsModule,
    RolePlayModule,
    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
      },
      plugins: [
        new ClsPluginTransactional({
          imports: [PostgresDatabaseModule],
          adapter: new TransactionalAdapterDrizzleOrm({
            drizzleInstanceToken: 'NeonDBProvider',
          }),
          enableTransactionProxy: true,
        }),
      ],
    }),
    MessagesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
