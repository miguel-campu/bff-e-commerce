import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from '../../../../application/services/auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service: jest.Mocked<AuthService>;

  beforeEach(async () => {
    const mockAuthService = {
      login: jest.fn(),
      register: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should login', async () => {
    const credentials = { email: 'test@test.com', password: '123' };
    const expectedResponse = { user: {} as any, token: 'token', refreshToken: 'refresh' };
    service.login.mockResolvedValue(expectedResponse);

    const result = await controller.login(credentials);
    expect(result).toEqual(expectedResponse);
    expect(service.login).toHaveBeenCalledWith(credentials);
  });

  it('should register', async () => {
    const userData = { email: 'test@test.com', password: '123', name: 'Test' };
    const expectedResponse = { user: {} as any, token: 'token', refreshToken: 'refresh' };
    service.register.mockResolvedValue(expectedResponse);

    const result = await controller.register(userData);
    expect(result).toEqual(expectedResponse);
    expect(service.register).toHaveBeenCalledWith(userData);
  });
});
