import { Product, Order } from '../models/shop.model';

export interface IShopRepository {
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product>;
  createProduct(data: any): Promise<Product>;
  updateProduct(id: string, data: any): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  listOrders(filters?: any): Promise<any>;
  getOrder(id: string): Promise<Order>;
  createOrder(data: any): Promise<Order>;
  payOrder(id: string, paymentData: any): Promise<any>;

  getMetrics(): Promise<any>;
  getRevenue(period: string): Promise<any>;
  getCategorySales(): Promise<any>;
  getTopProducts(limit: number): Promise<any>;
}
