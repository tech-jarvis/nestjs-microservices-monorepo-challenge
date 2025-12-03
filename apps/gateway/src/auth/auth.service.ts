import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import { lastValueFrom } from 'rxjs';
import { RegisterUserRequestDto } from './dto/register-user-request.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { LoginRequestDto } from './dto/login-request.dto';
import { LoginResponseDto } from './dto/login-response.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
    private readonly jwtService: JwtService,
  ) {}

  async onModuleInit(): Promise<void> {
    await this.authClient.connect();
  }

  registerUser(payload: RegisterUserRequestDto): Promise<UserResponseDto> {
    return lastValueFrom(this.authClient.send({ cmd: 'users.register' }, payload));
  }

  listUsers(): Promise<UserResponseDto[]> {
    return lastValueFrom(this.authClient.send({ cmd: 'users.list' }, {}));
  }

  async login(payload: LoginRequestDto): Promise<LoginResponseDto> {
    const user = await lastValueFrom(
      this.authClient.send<UserResponseDto>({ cmd: 'users.login' }, payload),
    );
    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      name: user.name,
    });
    return { accessToken, user };
  }
}
