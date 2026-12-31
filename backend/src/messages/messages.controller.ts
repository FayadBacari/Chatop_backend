import { Body, Controller, Post, Request } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { MessageDTO } from '../common/message.dto';
import { CreateMessageDTO } from './dto/create-message.dto';
import { MessagesService } from './messages.service';

@ApiTags('Messages')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ type: MessageDTO })
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @ApiOperation({ summary: "Envoyer un message au sujet d'une location" })
  @ApiBadRequestResponse({ type: MessageDTO })
  @ApiNotFoundResponse({ type: MessageDTO })
  create(
    @Body() data: CreateMessageDTO,
    @Request() request: { user: { sub: number } },
  ): Promise<MessageDTO> {
    return this.messagesService.create(data, request.user.sub);
  }
}
