import { ConflictException, Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async register(data: { name: string; email: string; password: string }): Promise<UserDocument> {
    const existing = await this.usersRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('User already exists with this email');
    }

    return this.usersRepository.create(data);
  }

  getUsers(): Promise<UserDocument[]> {
    return this.usersRepository.findAll();
  }

  findByEmail(email: string): Promise<UserDocument | null> {
    return this.usersRepository.findByEmail(email);
  }
}
