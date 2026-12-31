import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsString,
  IsBoolean,
  IsDateString,
  IsArray,
  IsOptional,
  IsNumberString,
  IsDefined,
  IsIn,
  ValidateNested,
} from 'class-validator';

export class RolePlayUserDto {
  @ApiProperty({ type: String })
  @IsNumberString()
  id!: string;

  @ApiProperty({ type: String })
  @IsString()
  username!: string;

  @ApiProperty({ type: String })
  @IsString()
  profile_picture!: string;
}

export class RolePlayParticipantDto {
  @ApiProperty({ type: String })
  @IsNumberString()
  id!: string;

  @ApiProperty({ type: String })
  @IsNumberString()
  chat_id!: string;

  @ApiProperty({ type: String })
  @IsNumberString()
  user_id!: string;

  @ApiProperty({ type: Boolean })
  @IsBoolean()
  chat_is_muted!: boolean;

  @ApiProperty({ type: Boolean })
  @IsBoolean()
  chat_is_pinned!: boolean;

  @ApiProperty({ type: String, nullable: true })
  @IsOptional()
  @IsNumberString()
  latest_message_read_id!: string | null;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  created_at!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  updated_at!: string;
}

export class RolePlayParticipantWithUserDto extends RolePlayParticipantDto {
  @ApiProperty({ type: () => RolePlayUserDto })
  @IsDefined()
  @ValidateNested()
  @Type(() => RolePlayUserDto)
  user!: RolePlayUserDto;
}

export class RolePlayMessageDto {
  @ApiProperty({ type: String })
  @IsNumberString()
  id!: string;

  @ApiProperty({ type: String })
  @IsString()
  content!: string;

  @ApiProperty({ enum: ['IC', 'OOC'] })
  @IsIn(['IC', 'OOC'])
  form!: 'IC' | 'OOC';

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  created_at!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  updated_at!: string;
}

export class RolePlayChatDto {
  @ApiProperty({ type: String })
  @IsNumberString()
  id!: string;

  @ApiProperty({ type: String, nullable: true })
  @IsOptional()
  @IsNumberString()
  latest_message_id!: string | null;

  @ApiProperty({ type: String })
  @IsNumberString()
  starter_id!: string;

  @ApiProperty({ type: String })
  @IsNumberString()
  initiator_id!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  created_at!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  @IsDateString()
  updated_at!: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @IsOptional()
  @IsDateString()
  ended_at!: string | null;

  @ApiProperty({
    type: () => RolePlayMessageDto,
    nullable: true,
  })
  @IsOptional()
  @ValidateNested()
  @Type(() => RolePlayMessageDto)
  latest_message!: RolePlayMessageDto | null;

  @ApiProperty({ type: () => [RolePlayParticipantWithUserDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RolePlayParticipantWithUserDto)
  participants!: RolePlayParticipantWithUserDto[];
}

export class RolePlayDto extends RolePlayParticipantDto {
  @ApiProperty({ type: () => RolePlayChatDto })
  @IsDefined()
  @ValidateNested()
  @Type(() => RolePlayChatDto)
  chat!: RolePlayChatDto;
}
