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

  @IsEnum(['IC', 'OOC'])
  form!: 'IC' | 'OOC';

  @IsBoolean()
  @IsOptional()
  isPinned?: boolean;

  @IsOptional()
  @IsString()
  replyToMessageId?: string;
}
