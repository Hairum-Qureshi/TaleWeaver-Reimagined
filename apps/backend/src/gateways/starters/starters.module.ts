import { Module } from '@nestjs/common';
import { StartersGateway } from './starters.gateway';

@Module({
  providers: [StartersGateway],
  exports: [StartersGateway],
})
export class StartersModule {}
