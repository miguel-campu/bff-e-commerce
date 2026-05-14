import { Test, TestingModule } from '@nestjs/testing';
import { ShopService } from './shop.service';
import { IShopRepository } from '../../domain/ports/shop.repository';

describe('ShopService', () => {
  let service: ShopService;
  let repo: jest.Mocked<IShopRepository>;

  beforeEach(async () => {
    const mockRepo = {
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
      providers: [
        ShopService,
        {
          provide: 'IShopRepository',
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<ShopService>(ShopService);
    repo = module.get('IShopRepository');
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should list products', async () => {
    const products = [{ id: '1', name: 'P1' } as any];
    repo.listProducts.mockResolvedValue(products);
    const res = await service.listProducts();
    expect(res).toEqual(products);
  });

  it('should get product', async () => {
    const product = { id: '1' } as any;
    repo.getProduct.mockResolvedValue(product);
    expect(await service.getProduct('1')).toEqual(product);
  });

  it('should create product', async () => {
    const data = { name: 'P' };
    repo.createProduct.mockResolvedValue({ id: '1', ...data } as any);
    expect(await service.createProduct(data)).toEqual({ id: '1', ...data });
  });

  it('should update product', async () => {
    const data = { name: 'U' };
    repo.updateProduct.mockResolvedValue({ id: '1', ...data } as any);
    expect(await service.updateProduct('1', data)).toEqual({ id: '1', ...data });
  });

  it('should delete product', async () => {
    repo.deleteProduct.mockResolvedValue(undefined);
    await service.deleteProduct('1');
    expect(repo.deleteProduct).toHaveBeenCalledWith('1');
  });

  it('should list orders', async () => {
    const orders = { data: [], total: 0 };
    repo.listOrders.mockResolvedValue(orders);
    const res = await service.listOrders({});
    expect(res).toEqual(orders);
  });

  it('should get order', async () => {
    const order = { id: '1' } as any;
    repo.getOrder.mockResolvedValue(order);
    expect(await service.getOrder('1')).toEqual(order);
  });

  it('should create order', async () => {
    const data = { items: [] };
    repo.createOrder.mockResolvedValue({ id: '1', ...data } as any);
    expect(await service.createOrder(data)).toEqual({ id: '1', ...data });
  });

  it('should pay order', async () => {
    repo.payOrder.mockResolvedValue({ success: true });
    expect(await service.payOrder('1', {})).toEqual({ success: true });
  });

  it('should get metrics', async () => {
    repo.getMetrics.mockResolvedValue({ m: 1 });
    expect(await service.getMetrics()).toEqual({ m: 1 });
  });

  it('should get revenue', async () => {
    repo.getRevenue.mockResolvedValue([]);
    expect(await service.getRevenue('d')).toEqual([]);
  });

  it('should get category sales', async () => {
    repo.getCategorySales.mockResolvedValue([]);
    expect(await service.getCategorySales()).toEqual([]);
  });

  it('should get top products', async () => {
    repo.getTopProducts.mockResolvedValue([]);
    expect(await service.getTopProducts(5)).toEqual([]);
  });
});
