import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterUserRequestDto } from './dto/register-user-request.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { LoginRequestDto } from './dto/login-request.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { Request } from 'express';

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

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('bearer')
  @ApiOkResponse({ type: UserResponseDto })
  profile(@Req() req: Request): UserResponseDto {
    // user is populated by JwtStrategy.validate
    return req.user as UserResponseDto;
  }
}
