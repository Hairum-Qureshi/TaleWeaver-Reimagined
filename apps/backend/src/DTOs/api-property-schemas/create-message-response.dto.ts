import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  IsNotEmpty,
} from 'class-validator';

export enum MessageForm {
  OOC = 'OOC',
  IC = 'IC',
}

export class CreateMessageDto {
  @ApiProperty({
    description: 'The message content',
    example: 'Hello! How are you?',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  content!: string;

  @ApiProperty({
    description: 'Whether the message is in-character or out-of-character',
    enum: MessageForm,
    example: MessageForm.IC,
  })
  @IsEnum(MessageForm)
  form!: MessageForm;

  @ApiPropertyOptional({
    description: 'Whether the message should be pinned',
    default: false,
    example: false,
  })
  @IsOptional()
  @IsBoolean()
  isPinned!: boolean;

  @ApiPropertyOptional({
    description: 'ID of the message being replied to',
    example: '136935333513306112',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  replyToMessageId!: string;
}

export class MessageResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  chat_id!: string;

  @ApiProperty()
  content!: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
  })
  created_at!: Date;

  @ApiProperty({
    type: String,
    format: 'date-time',
  })
  updated_at!: Date;

  @ApiProperty()
  sender_id!: string;

  @ApiProperty({
    enum: MessageForm,
  })
  form!: MessageForm;

  @ApiProperty()
  is_pinned!: boolean;

  @ApiProperty({
    nullable: true,
    type: String,
  })
  reply_to_msg_id!: string | null;
}
