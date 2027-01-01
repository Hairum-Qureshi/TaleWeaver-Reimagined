import {
  Controller,
  Post,
  UseGuards,
  HttpCode,
  HttpStatus,
  Body,
  Get,
  Param,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolePlayService } from './role-play.service';
import { CreateRolePlayDto } from '../DTOs/create-role-play.dto';
import { CurrentUser } from 'src/decorators/currentUser.decorator';
import { ApiResponse } from '@nestjs/swagger';
import { RolePlayChatDto } from 'src/DTOs/api-property-schemas/all-role-play-chats.response.dto';
import { RolePlayChatDetailsDto } from 'src/DTOs/api-property-schemas/role-play-chat-details.response.dto';

@Controller('role-play')
export class RolePlayController {
  constructor(private readonly rolePlayService: RolePlayService) {}

  // TODO - document the purpose and usage of this controller and its endpoints

  @Post('new')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  createNewRolePlay(
    @Body() createRolePlayDto: CreateRolePlayDto,
    @CurrentUser('sub') userId: string,
  ) {
    return this.rolePlayService.createNewRolePlay(createRolePlayDto, userId);
  }

  @Get('all')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns all role plays for the current user',
    type: [RolePlayChatDto],
  })
  getAllRolePlays(@CurrentUser('sub') userId: string) {
    return this.rolePlayService.getAllRolePlays(userId);
  }

  // TODO - will need to include middleware to prevent unauthorized access to role plays by users who are not participants
  @Get(':rpId')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns the role play with the specified ID',
    type: RolePlayChatDetailsDto,
  })
  getRolePlayById(@Param('rpId') rpId: string) {
    return this.rolePlayService.getRolePlayById(rpId);
  }
}
