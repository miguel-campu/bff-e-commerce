import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from '../../../../application/services/auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() credentials: any) {
    return this.authService.login(credentials);
  }

  @Post('register')
  async register(@Body() userData: any) {
    return this.authService.register(userData);
  }
}
