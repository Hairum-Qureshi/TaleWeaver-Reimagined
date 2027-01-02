import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { SanitizeMarkdown } from 'src/decorators/sanitize-markdown.decorator';

export class CreateMessageDto {
  @IsString()
  @SanitizeMarkdown()
  @MaxLength(2000)
  @MinLength(100)
  content!: string;

  @IsString()
  @IsEnum(['IC', 'OOC'])
  form!: string;

  @IsBoolean()
  @IsOptional()
  isPinned?: boolean;

  @IsOptional()
  @IsString()
  replyToMessageId?: string;
}
