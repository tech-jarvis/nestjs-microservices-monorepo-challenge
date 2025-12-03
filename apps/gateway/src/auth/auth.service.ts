import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(@Inject('AUTH_SERVICE') private readonly authClient: ClientProxy) {}

  async onModuleInit(): Promise<void> {
    await this.authClient.connect();
  }
}
