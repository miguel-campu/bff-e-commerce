import { Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from '../../domain/ports/user.repository';
import { User, AuthResponse } from '../../domain/models/user.model';

@Injectable()
export class AuthService {
  constructor(
    @Inject('IUserRepository') private readonly userRepo: IUserRepository,
  ) {}

  async login(credentials: any): Promise<AuthResponse> {
    return this.userRepo.login(credentials);
  }

  async register(userData: any): Promise<AuthResponse> {
    return this.userRepo.register(userData);
  }
}
