import { Test, TestingModule } from '@nestjs/testing';
import { ShopController } from './shop.controller';
import { ShopService } from '../../../../application/services/shop.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

describe('ShopController', () => {
  let controller: ShopController;
  let service: jest.Mocked<ShopService>;

  beforeEach(async () => {
    const mockShopService = {
      listProducts: jest.fn(),
      getProduct: jest.fn(),
      createProduct: jest.fn(),
      updateProduct: jest.fn(),
      deleteProduct: jest.fn(),
      listOrders: jest.fn(),
      getOrder: jest.fn(),
      createOrder: jest.fn(),
      payOrder: jest.fn(),
      getMetrics: jest.fn(),
      getRevenue: jest.fn(),
      getCategorySales: jest.fn(),
      getTopProducts: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ShopController],
      providers: [
        {
          provide: ShopService,
          useValue: mockShopService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<ShopController>(ShopController);
    service = module.get(ShopService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should list products', async () => {
    const products = [{ id: '1', name: 'Product 1' } as any];
    service.listProducts.mockResolvedValue(products);
    const result = await controller.listProducts();
    expect(result).toEqual(products);
    expect(service.listProducts).toHaveBeenCalled();
  });

  it('should get product', async () => {
    const product = { id: '1', name: 'Product 1' } as any;
    service.getProduct.mockResolvedValue(product);
    const result = await controller.getProduct('1');
    expect(result).toEqual(product);
    expect(service.getProduct).toHaveBeenCalledWith('1');
  });

  it('should create product', async () => {
    const data = { name: 'New Product' };
    const product = { id: '1', ...data } as any;
    service.createProduct.mockResolvedValue(product);
    const result = await controller.createProduct(data);
    expect(result).toEqual(product);
    expect(service.createProduct).toHaveBeenCalledWith(data);
  });

  it('should update product', async () => {
    const data = { name: 'Updated Product' };
    const product = { id: '1', ...data } as any;
    service.updateProduct.mockResolvedValue(product);
    const result = await controller.updateProduct('1', data);
    expect(result).toEqual(product);
    expect(service.updateProduct).toHaveBeenCalledWith('1', data);
  });

  it('should delete product', async () => {
    service.deleteProduct.mockResolvedValue(undefined);
    await controller.deleteProduct('1');
    expect(service.deleteProduct).toHaveBeenCalledWith('1');
  });

  it('should list orders', async () => {
    const orders = { data: [], total: 0 };
    service.listOrders.mockResolvedValue(orders);
    const result = await controller.listOrders({});
    expect(result).toEqual(orders);
    expect(service.listOrders).toHaveBeenCalledWith({});
  });

  it('should get order', async () => {
    const order = { id: '1' } as any;
    service.getOrder.mockResolvedValue(order);
    const result = await controller.getOrder('1');
    expect(result).toEqual(order);
    expect(service.getOrder).toHaveBeenCalledWith('1');
  });

  it('should create order', async () => {
    const data = { items: [] };
    const order = { id: '1', ...data } as any;
    service.createOrder.mockResolvedValue(order);
    const result = await controller.createOrder(data);
    expect(result).toEqual(order);
    expect(service.createOrder).toHaveBeenCalledWith(data);
  });

  it('should pay order', async () => {
    const paymentData = { method: 'card' };
    service.payOrder.mockResolvedValue({ success: true });
    const result = await controller.payOrder('1', paymentData);
    expect(result).toEqual({ success: true });
    expect(service.payOrder).toHaveBeenCalledWith('1', paymentData);
  });

  it('should get metrics', async () => {
    const metrics = { totalRevenue: 100 };
    service.getMetrics.mockResolvedValue(metrics);
    const result = await controller.getMetrics();
    expect(result).toEqual(metrics);
    expect(service.getMetrics).toHaveBeenCalled();
  });

  it('should get revenue', async () => {
    const revenue = [{ date: '2023-01-01', amount: 100 }];
    service.getRevenue.mockResolvedValue(revenue);
    const result = await controller.getRevenue('daily');
    expect(result).toEqual(revenue);
    expect(service.getRevenue).toHaveBeenCalledWith('daily');
  });

  it('should get category sales', async () => {
    const categorySales = [{ category: 'C1', total: 100 }];
    service.getCategorySales.mockResolvedValue(categorySales);
    const result = await controller.getCategorySales();
    expect(result).toEqual(categorySales);
    expect(service.getCategorySales).toHaveBeenCalled();
  });

  it('should get top products', async () => {
    const topProducts = [{ id: '1', name: 'P1', sales: 10 }];
    service.getTopProducts.mockResolvedValue(topProducts);
    const result = await controller.getTopProducts(5);
    expect(result).toEqual(topProducts);
    expect(service.getTopProducts).toHaveBeenCalledWith(5);
  });
});
