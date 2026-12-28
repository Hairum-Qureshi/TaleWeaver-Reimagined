import { Module } from '@nestjs/common';
import { StartersService } from './starters.service';
import { StartersGateway } from './starters.gateway';

@Module({
  providers: [StartersGateway, StartersService],
  exports: [StartersGateway],
})
export class StartersModule {}
