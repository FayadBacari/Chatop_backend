import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(200)
  register(@Body() data: RegisterDTO) {
    return this.authService.register(data);
  }

  @Post('login')
  @HttpCode(200)
  login(@Body() data: LoginDTO) {
    return this.authService.login(data);
  }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  getMe(@Request() request: { user: { sub: number } }) {
    return this.authService.getMe(request.user.sub);
  }
}
