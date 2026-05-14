import { Test, TestingModule } from '@nestjs/testing';
import { UserModule } from './user.module';
import { ConfigModule } from '@nestjs/config';

describe('UserModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        UserModule
      ],
    }).compile();
  });

  it('should be defined', () => {
    const userModule = module.get<UserModule>(UserModule);
    expect(userModule).toBeDefined();
  });
});
