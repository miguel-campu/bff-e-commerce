import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from '../../../../application/services/user.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

describe('UserController', () => {
  let controller: UserController;
  let service: jest.Mocked<UserService>;

  beforeEach(async () => {
    const mockUserService = {
      findAll: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<UserController>(UserController);
    service = module.get(UserService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should find all users', async () => {
    const users = [{ id: '1', name: 'User 1' } as any];
    service.findAll.mockResolvedValue(users);
    const result = await controller.findAll();
    expect(result).toEqual(users);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('should find one user', async () => {
    const user = { id: '1', name: 'User 1' } as any;
    service.findOne.mockResolvedValue(user);
    const result = await controller.findOne('1');
    expect(result).toEqual(user);
    expect(service.findOne).toHaveBeenCalledWith('1');
  });

  it('should create a user', async () => {
    const userData = { name: 'New User' };
    const user = { id: '2', ...userData } as any;
    service.create.mockResolvedValue(user);
    const result = await controller.create(userData);
    expect(result).toEqual(user);
    expect(service.create).toHaveBeenCalledWith(userData);
  });

  it('should update a user', async () => {
    const userData = { name: 'Updated User' };
    const user = { id: '1', ...userData } as any;
    service.update.mockResolvedValue(user);
    const result = await controller.update('1', userData);
    expect(result).toEqual(user);
    expect(service.update).toHaveBeenCalledWith('1', userData);
  });

  it('should remove a user', async () => {
    service.remove.mockResolvedValue(undefined);
    await controller.remove('1');
    expect(service.remove).toHaveBeenCalledWith('1');
  });
});
