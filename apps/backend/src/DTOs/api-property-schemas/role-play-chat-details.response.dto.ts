import { ApiProperty, OmitType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsDefined,
  IsIn,
  IsNumberString,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import {
  RolePlayMessageDto,
  RolePlayParticipantDto,
  RolePlayUserDto,
} from './all-role-play-chats.response.dto';
import { CreateStarterResponseDto } from './create-starter-response.dto';
import { activityStatusEnum } from '../../schema';

export class RolePlayParticipantUserDto extends RolePlayUserDto {
  @ApiProperty({ enum: activityStatusEnum.enumValues })
  @IsIn(activityStatusEnum.enumValues)
  activity_status!: (typeof activityStatusEnum.enumValues)[number];
}

export class RolePlayDetailsParticipantDto extends RolePlayParticipantDto {
  @ApiProperty({ type: () => RolePlayParticipantUserDto })
  @IsDefined()
  @ValidateNested()
  @Type(() => RolePlayParticipantUserDto)
  user!: RolePlayParticipantUserDto;
}

export class RolePlayStarterOwnerDto extends RolePlayUserDto {
  @ApiProperty({ type: String })
  @IsString()
  timezone!: string;
}

// `content` is omitted to drop the input-only length rules and markdown sanitizer
export class RolePlayStarterDto extends OmitType(CreateStarterResponseDto, [
  'content',
  'character_id',
  'tags',
] as const) {
  @ApiProperty({ type: String })
  @IsString()
  content!: string;

  @ApiProperty({ type: String, nullable: true })
  @IsOptional()
  @IsString()
  character_id!: string | null;

  @ApiProperty({ type: [String], nullable: true })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(5)
  @IsString({ each: true })
  tags!: string[] | null;

  @ApiProperty({ type: () => RolePlayStarterOwnerDto })
  @IsDefined()
  @ValidateNested()
  @Type(() => RolePlayStarterOwnerDto)
  owner!: RolePlayStarterOwnerDto;
}

export class RolePlayChatMessageSenderDto extends RolePlayUserDto {
  @ApiProperty({ type: String })
  @IsString()
  timezone!: string;
}

export class RolePlayChatMessageDto extends RolePlayMessageDto {
  @ApiProperty({ type: String })
  @IsNumberString()
  chat_id!: string;

  @ApiProperty({ type: String })
  @IsNumberString()
  sender_id!: string;

  @ApiProperty({ type: Boolean })
  @IsBoolean()
  is_pinned!: boolean;

  @ApiProperty({ type: String, nullable: true })
  @IsOptional()
  @IsNumberString()
  reply_to_msg_id!: string | null;

  @ApiProperty({ type: () => RolePlayChatMessageSenderDto })
  @IsDefined()
  @ValidateNested()
  @Type(() => RolePlayChatMessageSenderDto)
  sender!: RolePlayChatMessageSenderDto;
}

export class RolePlayChatDetailsDto {
  @ApiProperty({ type: String })
  @IsNumberString()
  id!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  created_at!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  updated_at!: string;

  @ApiProperty({ type: String, format: 'date-time', nullable: true })
  @IsOptional()
  @IsDateString()
  ended_at!: string | null;

  // chats.starter_id is nullable, so a chat can exist without a starter
  @ApiProperty({ type: () => RolePlayStarterDto, nullable: true })
  @IsOptional()
  @ValidateNested()
  @Type(() => RolePlayStarterDto)
  starter!: RolePlayStarterDto | null;

  @ApiProperty({ type: () => [RolePlayDetailsParticipantDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RolePlayDetailsParticipantDto)
  participants!: RolePlayDetailsParticipantDto[];

  @ApiProperty({ type: () => [RolePlayChatMessageDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RolePlayChatMessageDto)
  messages!: RolePlayChatMessageDto[];
}
