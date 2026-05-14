import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ShopController } from '../adapters/http/controllers/shop.controller';
import { ShopService } from '../../application/services/shop.service';
import { GoBackendAdapter } from '../adapters/external/go-backend.adapter';

@Module({
  imports: [HttpModule],
  controllers: [ShopController],
  providers: [
    ShopService,
    {
      provide: 'IShopRepository',
      useClass: GoBackendAdapter,
    },
  ],
})
export class ShopModule {}
