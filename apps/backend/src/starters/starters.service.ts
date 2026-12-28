import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStarterDto } from 'src/DTOs/create-starter.dto';
import { StarterRepository } from '../repositories/starter.repository';
import SnowflakeId from 'snowflake-id';
import { StartersGateway } from 'src/gateways/starters/starters.gateway';

@Injectable()
export class StartersService {
  constructor(
    private readonly starterRepository: StarterRepository,
    private readonly startersGateway: StartersGateway,
  ) {}

  async createStarter(createStarterDto: CreateStarterDto, userId: string) {
    const snowflake = new SnowflakeId({
      mid: 42,
      offset: (2026 - 1970) * 31536000 * 1000,
    });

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
      id: snowflake.generate(),
      userId,
    });

    if (starter) this.startersGateway.emitNewStarter(starter);
    return starter;
  }

  async getAllStarters() {
    return await this.starterRepository.getAllStarters();
  }
}
