import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { IUserRepository } from '../../../domain/ports/user.repository';
import { IShopRepository } from '../../../domain/ports/shop.repository';
import { User, AuthResponse } from '../../../domain/models/user.model';
import { Product, Order } from '../../../domain/models/shop.model';

@Injectable()
export class GoBackendAdapter implements IUserRepository, IShopRepository {
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>('GO_BACKEND_URL', 'http://localhost:8081');
  }

  // User methods
  async login(credentials: any): Promise<AuthResponse> {
    const { data } = await firstValueFrom(
      this.httpService.post<AuthResponse>(`${this.baseUrl}/auth/login`, credentials)
    );
    return data;
  }

  async register(userData: any): Promise<AuthResponse> {
    const { data } = await firstValueFrom(
      this.httpService.post<AuthResponse>(`${this.baseUrl}/auth/register`, userData)
    );
    return data;
  }

  async listUsers(): Promise<User[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<User[]>(`${this.baseUrl}/users`)
    );
    return data;
  }

  async getUser(id: string): Promise<User> {
    const { data } = await firstValueFrom(
      this.httpService.get<User>(`${this.baseUrl}/users/${id}`)
    );
    return data;
  }

  async createUser(userData: any): Promise<User> {
    const { data } = await firstValueFrom(
      this.httpService.post<User>(`${this.baseUrl}/users`, userData)
    );
    return data;
  }

  async updateUser(id: string, userData: any): Promise<User> {
    const { data } = await firstValueFrom(
      this.httpService.put<User>(`${this.baseUrl}/users/${id}`, userData)
    );
    return data;
  }

  async deleteUser(id: string): Promise<void> {
    await firstValueFrom(
      this.httpService.delete(`${this.baseUrl}/users/${id}`)
    );
  }

  // Product methods
  async listProducts(): Promise<Product[]> {
    const { data } = await firstValueFrom(
      this.httpService.get<Product[]>(`${this.baseUrl}/products`)
    );
    return data;
  }

  async getProduct(id: string): Promise<Product> {
    const { data } = await firstValueFrom(
      this.httpService.get<Product>(`${this.baseUrl}/products/${id}`)
    );
    return data;
  }

  async createProduct(productData: any): Promise<Product> {
    const { data } = await firstValueFrom(
      this.httpService.post<Product>(`${this.baseUrl}/products`, productData)
    );
    return data;
  }

  async updateProduct(id: string, productData: any): Promise<Product> {
    const { data } = await firstValueFrom(
      this.httpService.put<Product>(`${this.baseUrl}/products/${id}`, productData)
    );
    return data;
  }

  async deleteProduct(id: string): Promise<void> {
    await firstValueFrom(
      this.httpService.delete(`${this.baseUrl}/products/${id}`)
    );
  }

  // Order methods
  async listOrders(filters?: any): Promise<any> {
    const { data } = await firstValueFrom(
      this.httpService.get<any>(`${this.baseUrl}/orders`, { params: filters })
    );
    return data;
  }

  async getOrder(id: string): Promise<Order> {
    const { data } = await firstValueFrom(
      this.httpService.get<Order>(`${this.baseUrl}/orders/${id}`)
    );
    return data;
  }

  async createOrder(orderData: any): Promise<Order> {
    const { data } = await firstValueFrom(
      this.httpService.post<Order>(`${this.baseUrl}/orders`, orderData)
    );
    return data;
  }

  async payOrder(id: string, paymentData: any): Promise<any> {
    const { data } = await firstValueFrom(
      this.httpService.post(`${this.baseUrl}/orders/${id}/pay`, paymentData)
    );
    return data;
  }

  // Analytics methods
  async getMetrics(): Promise<any> {
    const { data } = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/analytics/metrics`)
    );
    return data;
  }

  async getRevenue(period: string): Promise<any> {
    const { data } = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/analytics/revenue`, { params: { period } })
    );
    return data;
  }

  async getCategorySales(): Promise<any> {
    const { data } = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/analytics/categories`)
    );
    return data;
  }

  async getTopProducts(limit: number): Promise<any> {
    const { data } = await firstValueFrom(
      this.httpService.get(`${this.baseUrl}/analytics/top-products`, { params: { limit } })
    );
    return data;
  }
}
