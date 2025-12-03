import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  create(data: { name: string; email: string; password: string }): Promise<UserDocument> {
    return this.usersRepository.create(data);
  }

  findAll(): Promise<UserDocument[]> {
    return this.usersRepository.findAll();
  }

  findByEmail(email: string): Promise<UserDocument | null> {
    return this.usersRepository.findByEmail(email);
  }
}
