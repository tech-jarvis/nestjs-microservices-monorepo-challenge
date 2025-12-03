import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern({ cmd: 'users.register' })
  register(@Payload() data: { name: string; email: string; password: string }) {
    return this.usersService.register(data);
  }

  @MessagePattern({ cmd: 'users.list' })
  getUsers() {
    return this.usersService.getUsers();
  }

  @MessagePattern({ cmd: 'users.login' })
  login(@Payload() data: { email: string; password: string }) {
    return this.usersService.login(data);
  }
}
