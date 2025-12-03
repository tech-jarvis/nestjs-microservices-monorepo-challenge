import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { RegisterUserRequestDto } from './dto/register-user-request.dto';
import { UserResponseDto } from './dto/user-response.dto';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(@Inject('AUTH_SERVICE') private readonly authClient: ClientProxy) {}

  async onModuleInit(): Promise<void> {
    await this.authClient.connect();
  }

  registerUser(payload: RegisterUserRequestDto): Promise<UserResponseDto> {
    return lastValueFrom(this.authClient.send({ cmd: 'users.register' }, payload));
  }

  listUsers(): Promise<UserResponseDto[]> {
    return lastValueFrom(this.authClient.send({ cmd: 'users.list' }, {}));
  }
}
