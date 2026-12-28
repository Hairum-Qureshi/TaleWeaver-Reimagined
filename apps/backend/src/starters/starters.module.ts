import { Module } from '@nestjs/common';
import { StartersController } from './starters.controller';
import { StartersService } from './starters.service';
import { StarterRepository } from '../repositories/starter.repository';
import { NeonDBProvider } from 'src/providers/postgres-db';
import { StartersGateway } from 'src/gateways/starters/starters.gateway';

@Module({
  controllers: [StartersController],
  providers: [
    StartersService,
    StarterRepository,
    NeonDBProvider,
    StartersGateway,
  ],
})
export class StartersModule {}
