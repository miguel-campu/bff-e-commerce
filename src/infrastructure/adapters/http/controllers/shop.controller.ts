import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ShopService } from '../../../../application/services/shop.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@Controller()
@UseGuards(JwtAuthGuard)
export class ShopController {
  constructor(private readonly shopService: ShopService) {}

  @Get('products')
  async listProducts() {
    return this.shopService.listProducts();
  }

  @Get('products/:id')
  async getProduct(@Param('id') id: string) {
    return this.shopService.getProduct(id);
  }

  @Post('products')
  async createProduct(@Body() data: any) {
    return this.shopService.createProduct(data);
  }

  @Put('products/:id')
  async updateProduct(@Param('id') id: string, @Body() data: any) {
    return this.shopService.updateProduct(id, data);
  }

  @Delete('products/:id')
  async deleteProduct(@Param('id') id: string) {
    return this.shopService.deleteProduct(id);
  }

  @Get('orders')
  async listOrders(@Query() filters: any) {
    return this.shopService.listOrders(filters);
  }

  @Get('orders/:id')
  async getOrder(@Param('id') id: string) {
    return this.shopService.getOrder(id);
  }

  @Post('orders')
  async createOrder(@Body() data: any) {
    return this.shopService.createOrder(data);
  }

  @Post('orders/:id/pay')
  async payOrder(@Param('id') id: string, @Body() paymentData: any) {
    return this.shopService.payOrder(id, paymentData);
  }

  @Get('analytics/metrics')
  async getMetrics() {
    return this.shopService.getMetrics();
  }

  @Get('analytics/revenue')
  async getRevenue(@Param('period') period: string) {
    return this.shopService.getRevenue(period);
  }

  @Get('analytics/categories')
  async getCategorySales() {
    return this.shopService.getCategorySales();
  }

  @Get('analytics/top-products')
  async getTopProducts(@Param('limit') limit: number) {
    return this.shopService.getTopProducts(limit);
  }
}
