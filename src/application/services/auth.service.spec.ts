import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { IUserRepository } from '../../domain/ports/user.repository';

describe('AuthService', () => {
  let service: AuthService;
  let repo: jest.Mocked<IUserRepository>;

  beforeEach(async () => {
    const mockRepo = {
      login: jest.fn(),
      register: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: 'IUserRepository',
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    repo = module.get('IUserRepository');
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call repo.login', async () => {
    const creds = { email: 'test@test.com', password: '123' };
    const expectedRes = { user: { id: '1' } as any, token: 'abc', refreshToken: 'def' };
    repo.login.mockResolvedValue(expectedRes);

    const result = await service.login(creds);

    expect(result).toEqual(expectedRes);
    expect(repo.login).toHaveBeenCalledWith(creds);
  });

  it('should call repo.register', async () => {
    const userData = { email: 'test@test.com', password: '123', name: 'Test' };
    const expectedRes = { user: { id: '1' } as any, token: 'abc', refreshToken: 'def' };
    repo.register.mockResolvedValue(expectedRes);

    const result = await service.register(userData);

    expect(result).toEqual(expectedRes);
    expect(repo.register).toHaveBeenCalledWith(userData);
  });
});
