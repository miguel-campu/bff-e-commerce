import { Test, TestingModule } from '@nestjs/testing';
import { ShopModule } from './shop.module';
import { ConfigModule } from '@nestjs/config';

describe('ShopModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        ShopModule
      ],
    }).compile();
  });

  it('should be defined', () => {
    const shopModule = module.get<ShopModule>(ShopModule);
    expect(shopModule).toBeDefined();
  });
});
