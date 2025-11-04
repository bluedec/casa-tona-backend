
import { Controller, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  isSessionValid(sessionToken: string): boolean {
    return this.authService.isSessionValid(sessionToken);
  }
  @Get()
  refreshSession(refreshToken: string): string {
    return this.authService.refreshSession(refreshToken);
  }
}
