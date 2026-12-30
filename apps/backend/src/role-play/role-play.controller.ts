import {
  Controller,
  Post,
  UseGuards,
  HttpCode,
  HttpStatus,
  Body,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolePlayService } from './role-play.service';
import { CreateRolePlayDto } from '../DTOs/create-role-play.dto';
import { CurrentUser } from 'src/decorators/currentUser.decorator';

@Controller('role-play')
export class RolePlayController {
  constructor(private readonly rolePlayService: RolePlayService) {}

  @Post('new')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  createNewRolePlay(
    @Body() createRolePlayDto: CreateRolePlayDto,
    @CurrentUser('sub') userId: string,
  ) {
    return this.rolePlayService.createNewRolePlay(createRolePlayDto, userId);
  }
}
