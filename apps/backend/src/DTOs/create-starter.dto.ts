import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { SanitizeMarkdown } from 'src/decorators/sanitize-markdown.decorator';

export class CreateStarterDto {
  @IsString()
  @SanitizeMarkdown()
  @MaxLength(10000)
  content!: string;

  @IsOptional()
  @IsString()
  characterId!: string;

  @IsArray()
  @ArrayMaxSize(5)
  @IsString({ each: true })
  tags!: string[];
}
