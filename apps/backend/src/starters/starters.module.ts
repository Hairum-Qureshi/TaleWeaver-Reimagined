import { Module } from '@nestjs/common';
import { StartersController } from './starters.controller';
import { StartersService } from './starters.service';
import { StarterRepository } from '../repositories/starter.repository';
import { NeonDBProvider } from 'src/providers/postgres-db';

@Module({
  controllers: [StartersController],
  providers: [StartersService, StarterRepository, NeonDBProvider],
})
export class StartersModule {}
