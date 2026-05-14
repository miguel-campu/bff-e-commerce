import { User, AuthResponse } from '../models/user.model';

export interface IUserRepository {
  login(credentials: any): Promise<AuthResponse>;
  register(userData: any): Promise<AuthResponse>;
  listUsers(): Promise<User[]>;
  getUser(id: string): Promise<User>;
  createUser(userData: any): Promise<User>;
  updateUser(id: string, userData: any): Promise<User>;
  deleteUser(id: string): Promise<void>;
}
