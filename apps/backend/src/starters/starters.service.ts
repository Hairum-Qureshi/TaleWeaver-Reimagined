import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStarterDto } from 'src/DTOs/create-starter.dto';
import { StarterRepository } from '../repositories/starter.repository';
import { generateSnowflakeId } from 'src/utils/snowflake.util';
import { StartersGateway } from 'src/gateways/starters/starters.gateway';

@Injectable()
export class StartersService {
  constructor(
    private readonly starterRepository: StarterRepository,
    private readonly startersGateway: StartersGateway,
  ) {}

  async createStarter(createStarterDto: CreateStarterDto, userId: string) {
    const characterId = createStarterDto.characterId;

    if (characterId) {
      const character =
        await this.starterRepository.findCharacterById(characterId);

      if (!character)
        throw new NotFoundException(
          `Character not found with ID ${characterId}`,
        );
    }

    const starter = await this.starterRepository.createStarter({
      ...createStarterDto,
      id: generateSnowflakeId(),
      userId,
    });

    if (starter) this.startersGateway.emitNewStarter();
    return starter;
  }

  async getAllStarters() {
    return await this.starterRepository.getAllStarters();
  }
}
