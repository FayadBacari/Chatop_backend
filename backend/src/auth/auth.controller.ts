import { Body, Controller, Get, HttpCode, Post, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDTO } from './dto/login.dto';
import { RegisterDTO } from './dto/register.dto';
import { Public } from './public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  register(@Body() data: RegisterDTO) {
    return this.authService.register(data);
  }

  @Public()
  @Post('login')
  @HttpCode(200)
  login(@Body() data: LoginDTO) {
    return this.authService.login(data);
  }

  @Get('me')
  getMe(@Request() request: { user: { sub: number } }) {
    return this.authService.getMe(request.user.sub);
  }
}
