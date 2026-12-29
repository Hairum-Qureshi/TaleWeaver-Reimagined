import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { CacheConfig } from './config/cache-config';
import { StartersModule as GatewaysStartersModule } from './gateways/starters/starters.module';
import { ConnectionModule } from './gateways/connection.module';
import { StartersModule } from './starters/starters.module';
import { ChatModule } from './chat/chat.module';

@Module({
  imports: [
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CacheModule.registerAsync({ ...CacheConfig, isGlobal: true }),
    ConnectionModule,
    StartersModule,
    GatewaysStartersModule,
    ChatModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
