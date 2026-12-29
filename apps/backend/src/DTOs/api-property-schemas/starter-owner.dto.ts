import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class StarterOwnerDto {
  @ApiProperty({
    description: 'User ID',
    example: '9zbo3ag6xz2may2',
  })
  @IsString()
  id!: string;

  @ApiProperty({
    description: 'Username',
    example: 'john_doe',
  })
  @IsString()
  username!: string;

  @ApiProperty({
    description: 'Profile picture URL',
    example: 'https://example.com/profile.jpg',
  })
  @IsString()
  profile_picture!: string;

  @ApiProperty({
    description: 'User status',
    example: 'active',
  })
  @IsString()
  user_status!: string;
}
