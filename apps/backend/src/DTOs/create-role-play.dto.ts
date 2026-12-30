import { IsEnum, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateRolePlayDto {
  @IsString()
  starterId!: string;

  @IsString()
  @MaxLength(1000)
  @MinLength(10)
  messageContent!: string;

  @IsEnum(['OOC', 'IC'])
  messageForm!: 'OOC' | 'IC';
}
