import { Body, Controller, Get, HttpCode, Post, Request } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { MessageDTO } from '../common/message.dto';
import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';
import { TokenDTO } from './dto/token.dto';
import { UserDTO } from '../users/dto/user.dto';
import { Public } from './public.decorator';

@ApiTags('Authentification')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Créer un compte' })
  @ApiBadRequestResponse({ type: MessageDTO })
  register(@Body() data: RegisterDTO): Promise<TokenDTO> {
    return this.authService.register(data);
  }

  @Public()
  @Post('login')
  @HttpCode(200)
  @ApiOperation({ summary: 'Se connecter' })
  @ApiUnauthorizedResponse({ type: MessageDTO })
  login(@Body() data: LoginDTO): Promise<TokenDTO> {
    return this.authService.login(data);
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: "Obtenir l'utilisateur connecté" })
  @ApiUnauthorizedResponse({ type: MessageDTO })
  getMe(@Request() request: { user: { sub: number } }): Promise<UserDTO> {
    return this.authService.getMe(request.user.sub);
  }
}
