import { ApiProperty } from '@nestjs/swagger';
import { StarterOwnerDto } from './starter-owner.dto';
import { CreateStarterResponseDto } from './create-starter-response.dto';

export class StarterWithOwnerResponseDto extends CreateStarterResponseDto {
  @ApiProperty({ type: StarterOwnerDto })
  owner!: StarterOwnerDto;
}
