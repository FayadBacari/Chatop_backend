import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiNotFoundResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { MessageDTO } from '../common/message.dto';
import { UserDTO } from './dto/user.dto';
import { UsersService } from './users.service';

@ApiTags('Utilisateurs')
@ApiBearerAuth()
@ApiUnauthorizedResponse({ type: MessageDTO })
@Controller('user')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Obtenir un utilisateur' })
  @ApiNotFoundResponse({ type: MessageDTO })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<UserDTO> {
    return this.usersService.findOne(id);
  }
}
