import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';

const mockRepo = () => ({
  create: jest.fn(),
  findAll: jest.fn(),
  findByEmail: jest.fn(),
});

describe('UsersService', () => {
  let service: UsersService;
  let repository: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: UsersRepository,
          useFactory: mockRepo,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get(UsersRepository);
  });

  it('registers a new user when email is free', async () => {
    repository.findByEmail.mockResolvedValue(null);
    repository.create.mockResolvedValue({ id: '1', name: 'Jane', email: 'jane@test.com' });

    const result = await service.register({
      name: 'Jane',
      email: 'jane@test.com',
      password: 'secret',
    });

    expect(repository.create).toHaveBeenCalledWith({
      name: 'Jane',
      email: 'jane@test.com',
      password: 'secret',
    });
    expect(result).toEqual({ id: '1', name: 'Jane', email: 'jane@test.com' });
  });

  it('throws conflict when email already exists', async () => {
    repository.findByEmail.mockResolvedValue({ id: '1', email: 'exists@test.com' });

    await expect(
      service.register({ name: 'A', email: 'exists@test.com', password: 'p' }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('returns safe users for getUsers', async () => {
    repository.findAll.mockResolvedValue([
      { id: '1', name: 'Jane', email: 'jane@test.com', password: 'p' },
    ]);

    const users = await service.getUsers();
    expect(users).toEqual([{ id: '1', name: 'Jane', email: 'jane@test.com' }]);
  });

  it('logs in with valid credentials', async () => {
    repository.findByEmail.mockResolvedValue({
      id: '1',
      name: 'Jane',
      email: 'jane@test.com',
      password: 'secret',
    });

    const user = await service.login({ email: 'jane@test.com', password: 'secret' });
    expect(user).toEqual({ id: '1', name: 'Jane', email: 'jane@test.com' });
  });

  it('rejects invalid credentials', async () => {
    repository.findByEmail.mockResolvedValue({
      id: '1',
      name: 'Jane',
      email: 'jane@test.com',
      password: 'secret',
    });

    await expect(
      service.login({ email: 'jane@test.com', password: 'wrong' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
