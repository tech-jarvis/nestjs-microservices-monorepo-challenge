import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async register(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<{ id: string; name: string; email: string }> {
    const existing = await this.usersRepository.findByEmail(data.email);
    if (existing) {
      throw new ConflictException('User already exists with this email');
    }

    const user = await this.usersRepository.create(data);
    return this.toSafeUser(user);
  }

  async getUsers(): Promise<Array<{ id: string; name: string; email: string }>> {
    const users = await this.usersRepository.findAll();
    return users.map((user) => this.toSafeUser(user));
  }

  findByEmail(email: string): Promise<UserDocument | null> {
    return this.usersRepository.findByEmail(email);
  }

  async login(data: {
    email: string;
    password: string;
  }): Promise<{ id: string; name: string; email: string }> {
    const user = await this.usersRepository.findByEmail(data.email);
    if (!user || user.password !== data.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.toSafeUser(user);
  }

  private toSafeUser(user: UserDocument): { id: string; name: string; email: string } {
    const id = user.id ?? (user as any)._id?.toString();
    return { id, name: user.name, email: user.email };
  }
}
