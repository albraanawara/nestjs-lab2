import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from '../users/dto/signup.dto';
import { LoginDto } from '../users/dto/login.dto';
import { DtoValidationPipe } from '../common/dto-validation.pipe';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signup(@Body(new DtoValidationPipe(SignupDto)) dto: SignupDto) {
    return this.authService.signup(dto);
  }

  @Post('login')
  login(@Body(new DtoValidationPipe(LoginDto)) dto: LoginDto) {
    return this.authService.login(dto);
  }
}
