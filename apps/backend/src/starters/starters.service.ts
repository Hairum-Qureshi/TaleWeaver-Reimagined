import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStarterDto } from 'src/DTOs/create-starter.dto';
import { StarterRepository } from '../repositories/starter.repository';
import SnowflakeId from 'snowflake-id';

@Injectable()
export class StartersService {
  constructor(private readonly starterRepository: StarterRepository) {}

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

    return this.starterRepository.createStarter({
      ...createStarterDto,
      id: snowflake.generate(),
      userId,
    });
  }

  async getAllStarters() {
    return await this.starterRepository.getAllStarters();
  }
}
