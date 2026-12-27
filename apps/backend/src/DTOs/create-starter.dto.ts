import { ArrayMaxSize, IsArray, IsOptional, IsString } from 'class-validator';

export class CreateStarterDto {
  @IsString()
  content!: string;

  @IsOptional()
  @IsString()
  characterId!: string;

  @IsArray()
  @ArrayMaxSize(5)
  @IsString({ each: true })
  tags!: string[];
}
