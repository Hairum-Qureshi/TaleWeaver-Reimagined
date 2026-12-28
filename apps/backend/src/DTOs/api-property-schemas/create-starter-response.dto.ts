import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { SanitizeMarkdown } from 'src/decorators/sanitize-markdown.decorator';

export class CreateStarterResponseDto {
  @ApiProperty({
    description: 'User ID',
    example: '9zbo3ag6xz2may2',
  })
  @IsString()
  id!: string;

  @ApiProperty({
    description: 'Starter content',
    example: 'Once upon a time in a faraway land...',
  })
  @IsString()
  @MaxLength(6000)
  @MinLength(100)
  @SanitizeMarkdown()
  content!: string;

  @ApiProperty({
    description:
      'Character ID associated with the starter (can be null if no character is associated)',
    example: 'char_0abl4ag6yz5zax5 OR null',
  })
  @IsOptional()
  @IsString()
  character_id!: string;

  @ApiProperty({
    description: 'Owner ID of the starter',
    example: '9zbo3ag6xz2may2',
  })
  @IsString()
  owner_id!: string;

  @ApiProperty({
    description: 'Starter tags',
    example: ['fantasy', 'sci-fi'],
  })
  @IsArray()
  @ArrayMaxSize(5)
  @IsString({ each: true })
  tags!: string[];

  @ApiProperty({
    description: 'Number of likes for the starter',
    example: 42,
  })
  @IsNumber()
  num_likes!: number;

  @ApiProperty({
    description: 'Created at timestamp',
    example: '2024-06-01T12:00:00Z',
  })
  @IsString()
  created_at!: string;

  @ApiProperty({
    description: 'Updated at timestamp',
    example: '2024-06-01T12:00:00Z',
  })
  @IsString()
  updated_at!: string;
}
