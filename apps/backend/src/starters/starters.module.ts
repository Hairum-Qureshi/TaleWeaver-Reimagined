import { Module } from '@nestjs/common';
import { StartersController } from './starters.controller';
import { StartersService } from './starters.service';
import { StarterRepository } from '../repositories/starter.repository';

@Module({
  controllers: [StartersController],
  providers: [StartersService, StarterRepository],
})
export class StartersModule {}
