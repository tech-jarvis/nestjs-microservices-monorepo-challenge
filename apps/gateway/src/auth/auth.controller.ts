import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterUserRequestDto } from './dto/register-user-request.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { LoginRequestDto } from './dto/login-request.dto';
import { LoginResponseDto } from './dto/login-response.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOkResponse({ type: UserResponseDto })
  register(@Body() body: RegisterUserRequestDto): Promise<UserResponseDto> {
    return this.authService.registerUser(body);
  }

  @Get('users')
  @ApiOkResponse({ type: [UserResponseDto] })
  listUsers(): Promise<UserResponseDto[]> {
    return this.authService.listUsers();
  }

  @Post('login')
  @ApiOkResponse({ type: LoginResponseDto })
  login(@Body() body: LoginRequestDto): Promise<LoginResponseDto> {
    return this.authService.login(body);
  }
}
