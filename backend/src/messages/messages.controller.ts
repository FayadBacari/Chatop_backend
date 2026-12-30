import { Body, Controller, Post, Request } from '@nestjs/common';
import { CreateMessageDTO } from './dto/create-message.dto';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  create(
    @Body() data: CreateMessageDTO,
    @Request() request: { user: { sub: number } },
  ) {
    return this.messagesService.create(data, request.user.sub);
  }
}
