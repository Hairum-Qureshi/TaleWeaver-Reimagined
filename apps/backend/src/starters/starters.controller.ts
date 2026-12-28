import {
  Controller,
  Post,
  Get,
  UseGuards,
  HttpCode,
  HttpStatus,
  Body,
} from '@nestjs/common';
import { ApiResponse, ApiNotFoundResponse } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { StartersService } from './starters.service';
import { CreateStarterDto } from 'src/DTOs/create-starter.dto';
import { CreateStarterResponseDto } from 'src/DTOs/api-property-schemas/create-starter-response.dto';
import { CurrentUser } from 'src/decorators/currentUser.decorator';

@Controller('starters')
export class StartersController {
  constructor(private readonly startersService: StartersService) {}

  @Post('new')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: 200,
    description: 'Successfully created starter',
    type: CreateStarterResponseDto,
  })
  @ApiNotFoundResponse({
    description: 'Character not found',
  })
  createStarter(
    @Body() createStarterDto: CreateStarterDto,
    @CurrentUser('sub') userId: string,
  ) {
    return this.startersService.createStarter(createStarterDto, userId);
  }

  @Get('all')
  // @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved all starters',
    type: [CreateStarterResponseDto],
  })
  getAllStarters() {
    return this.startersService.getAllStarters();
  }
}
