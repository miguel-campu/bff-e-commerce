import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { IUserRepository } from '../../domain/ports/user.repository';

describe('UserService', () => {
  let service: UserService;
  let repo: jest.Mocked<IUserRepository>;

  beforeEach(async () => {
    const mockRepo = {
      listUsers: jest.fn(),
      getUser: jest.fn(),
      createUser: jest.fn(),
      updateUser: jest.fn(),
      deleteUser: jest.fn(),
      login: jest.fn(),
      register: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: 'IUserRepository',
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    repo = module.get('IUserRepository');
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should find all users', async () => {
    const users = [{ id: '1', name: 'User 1' } as any];
    repo.listUsers.mockResolvedValue(users);
    const result = await service.findAll();
    expect(result).toEqual(users);
    expect(repo.listUsers).toHaveBeenCalled();
  });

  it('should find one user', async () => {
    const user = { id: '1', name: 'User 1' } as any;
    repo.getUser.mockResolvedValue(user);
    const result = await service.findOne('1');
    expect(result).toEqual(user);
    expect(repo.getUser).toHaveBeenCalledWith('1');
  });

  it('should create a user', async () => {
    const userData = { name: 'New User' };
    const user = { id: '2', ...userData } as any;
    repo.createUser.mockResolvedValue(user);
    const result = await service.create(userData);
    expect(result).toEqual(user);
    expect(repo.createUser).toHaveBeenCalledWith(userData);
  });

  it('should update a user', async () => {
    const userData = { name: 'Updated User' };
    const user = { id: '1', ...userData } as any;
    repo.updateUser.mockResolvedValue(user);
    const result = await service.update('1', userData);
    expect(result).toEqual(user);
    expect(repo.updateUser).toHaveBeenCalledWith('1', userData);
  });

  it('should remove a user', async () => {
    repo.deleteUser.mockResolvedValue(undefined);
    await service.remove('1');
    expect(repo.deleteUser).toHaveBeenCalledWith('1');
  });
});
