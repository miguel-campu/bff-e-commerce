import { Inject, Injectable } from '@nestjs/common';
import { IUserRepository } from '../../domain/ports/user.repository';
import { User } from '../../domain/models/user.model';

@Injectable()
export class UserService {
  constructor(
    @Inject('IUserRepository') private readonly userRepo: IUserRepository,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepo.listUsers();
  }

  async findOne(id: string): Promise<User> {
    return this.userRepo.getUser(id);
  }

  async create(userData: any): Promise<User> {
    return this.userRepo.createUser(userData);
  }

  async update(id: string, userData: any): Promise<User> {
    return this.userRepo.updateUser(id, userData);
  }

  async remove(id: string): Promise<void> {
    return this.userRepo.deleteUser(id);
  }
}
