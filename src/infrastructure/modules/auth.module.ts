import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from '../adapters/http/controllers/auth.controller';
import { AuthService } from '../../application/services/auth.service';
import { GoBackendAdapter } from '../adapters/external/go-backend.adapter';
import { JwtStrategy } from '../adapters/http/guards/jwt.strategy';

@Module({
  imports: [
    HttpModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'tiendita_secret_key'),
        signOptions: { expiresIn: '72h' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    {
      provide: 'IUserRepository',
      useClass: GoBackendAdapter,
    },
  ],
  exports: [AuthService],
})
export class AuthModule {}
