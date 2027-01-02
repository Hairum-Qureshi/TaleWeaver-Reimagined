import {
  Controller,
  Post,
  UseGuards,
  HttpCode,
  HttpStatus,
  Param,
  Body,
} from '@nestjs/common';
import { CreateMessageDto } from 'src/DTOs/create-message.dto';
import { MessageResponseDto } from 'src/DTOs/api-property-schemas/create-message-response.dto';
import { ApiResponse } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { MessagesService } from './messages.service';
import { CurrentUser } from 'src/decorators/currentUser.decorator';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post(':rpId/new')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Returns the created message',
    type: MessageResponseDto,
  })
  createMessage(
    @Param('rpId') rpId: string,
    @Body() createMessageDto: CreateMessageDto,
    @CurrentUser('sub') userId: string,
  ) {
    return this.messagesService.createMessage(rpId, createMessageDto, userId);
  }
}
