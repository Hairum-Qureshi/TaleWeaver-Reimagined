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
import { AuthGuard } from '@nestjs/passport';
import { MessagesService } from './messages.service';
import { CurrentUser } from 'src/decorators/currentUser.decorator';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  // TODO - add Nest.js Swagger documentation decorators
  @Post(':rpId/new')
  @UseGuards(AuthGuard('jwt'))
  @HttpCode(HttpStatus.OK)
  createMessage(
    @Param('rpId') rpId: string,
    @Body() createMessageDto: CreateMessageDto,
    @CurrentUser('sub') userId: string,
  ) {
    return this.messagesService.createMessage(rpId, createMessageDto, userId);
  }
}
