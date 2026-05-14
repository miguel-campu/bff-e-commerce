import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { UserController } from '../adapters/http/controllers/user.controller';
import { UserService } from '../../application/services/user.service';
import { GoBackendAdapter } from '../adapters/external/go-backend.adapter';

@Module({
  imports: [HttpModule],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: 'IUserRepository',
      useClass: GoBackendAdapter,
    },
  ],
})
export class UserModule {}
