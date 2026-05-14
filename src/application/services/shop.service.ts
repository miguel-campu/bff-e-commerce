import { Inject, Injectable } from '@nestjs/common';
import { IShopRepository } from '../../domain/ports/shop.repository';
import { Product, Order } from '../../domain/models/shop.model';

@Injectable()
export class ShopService {
  constructor(
    @Inject('IShopRepository') private readonly shopRepo: IShopRepository,
  ) {}

  // Products
  async listProducts(): Promise<Product[]> {
    return this.shopRepo.listProducts();
  }

  async getProduct(id: string): Promise<Product> {
    return this.shopRepo.getProduct(id);
  }

  async createProduct(data: any): Promise<Product> {
    return this.shopRepo.createProduct(data);
  }

  async updateProduct(id: string, data: any): Promise<Product> {
    return this.shopRepo.updateProduct(id, data);
  }

  async deleteProduct(id: string): Promise<void> {
    return this.shopRepo.deleteProduct(id);
  }

  // Orders
  async listOrders(filters?: any): Promise<any> {
    return this.shopRepo.listOrders(filters);
  }

  async getOrder(id: string): Promise<Order> {
    return this.shopRepo.getOrder(id);
  }

  async createOrder(data: any): Promise<Order> {
    return this.shopRepo.createOrder(data);
  }

  async payOrder(id: string, paymentData: any): Promise<any> {
    return this.shopRepo.payOrder(id, paymentData);
  }

  // Analytics
  async getMetrics(): Promise<any> {
    return this.shopRepo.getMetrics();
  }

  async getRevenue(period: string): Promise<any> {
    return this.shopRepo.getRevenue(period);
  }

  async getCategorySales(): Promise<any> {
    return this.shopRepo.getCategorySales();
  }

  async getTopProducts(limit: number): Promise<any> {
    return this.shopRepo.getTopProducts(limit);
  }
}
