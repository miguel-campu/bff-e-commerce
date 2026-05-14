import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { GoBackendAdapter } from './go-backend.adapter';
import { of } from 'rxjs';
import { AxiosResponse } from 'axios';

describe('GoBackendAdapter', () => {
  let adapter: GoBackendAdapter;
  let httpService: jest.Mocked<HttpService>;
  let configService: jest.Mocked<ConfigService>;

  beforeEach(async () => {
    const mockHttpService = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    };

    const mockConfigService = {
      get: jest.fn().mockReturnValue('http://localhost:8081'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GoBackendAdapter,
        {
          provide: HttpService,
          useValue: mockHttpService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    adapter = module.get<GoBackendAdapter>(GoBackendAdapter);
    httpService = module.get(HttpService);
    configService = module.get(ConfigService);
  });

  it('should be defined', () => {
    expect(adapter).toBeDefined();
  });

  const mockAxiosResponse = (data: any): AxiosResponse => ({
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: { headers: {} as any },
  });

  it('should login', async () => {
    const creds = { email: 't@t.com', password: '123' };
    const res = { user: {} as any, token: 't', refreshToken: 'r' };
    httpService.post.mockReturnValue(of(mockAxiosResponse(res)));

    const result = await adapter.login(creds);
    expect(result).toEqual(res);
    expect(httpService.post).toHaveBeenCalledWith(expect.stringContaining('/auth/login'), creds);
  });

  it('should register', async () => {
    const userData = { email: 't@t.com', password: '123' };
    const res = { user: {} as any, token: 't', refreshToken: 'r' };
    httpService.post.mockReturnValue(of(mockAxiosResponse(res)));

    const result = await adapter.register(userData);
    expect(result).toEqual(res);
    expect(httpService.post).toHaveBeenCalledWith(expect.stringContaining('/auth/register'), userData);
  });

  it('should list users', async () => {
    const users = [{ id: '1' } as any];
    httpService.get.mockReturnValue(of(mockAxiosResponse(users)));

    const result = await adapter.listUsers();
    expect(result).toEqual(users);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/users'));
  });

  it('should get user', async () => {
    const user = { id: '1' } as any;
    httpService.get.mockReturnValue(of(mockAxiosResponse(user)));

    const result = await adapter.getUser('1');
    expect(result).toEqual(user);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/users/1'));
  });

  it('should create user', async () => {
    const data = { name: 'N' };
    const user = { id: '1', ...data } as any;
    httpService.post.mockReturnValue(of(mockAxiosResponse(user)));

    const result = await adapter.createUser(data);
    expect(result).toEqual(user);
    expect(httpService.post).toHaveBeenCalledWith(expect.stringContaining('/users'), data);
  });

  it('should update user', async () => {
    const data = { name: 'U' };
    const user = { id: '1', ...data } as any;
    httpService.put.mockReturnValue(of(mockAxiosResponse(user)));

    const result = await adapter.updateUser('1', data);
    expect(result).toEqual(user);
    expect(httpService.put).toHaveBeenCalledWith(expect.stringContaining('/users/1'), data);
  });

  it('should delete user', async () => {
    httpService.delete.mockReturnValue(of(mockAxiosResponse({})));
    await adapter.deleteUser('1');
    expect(httpService.delete).toHaveBeenCalledWith(expect.stringContaining('/users/1'));
  });

  // Shop methods
  it('should list products', async () => {
    const products = [{ id: '1' } as any];
    httpService.get.mockReturnValue(of(mockAxiosResponse(products)));

    const result = await adapter.listProducts();
    expect(result).toEqual(products);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/products'));
  });

  it('should get product', async () => {
    const product = { id: '1' } as any;
    httpService.get.mockReturnValue(of(mockAxiosResponse(product)));

    const result = await adapter.getProduct('1');
    expect(result).toEqual(product);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/products/1'));
  });

  it('should create product', async () => {
    const data = { name: 'P' };
    const product = { id: '1' } as any;
    httpService.post.mockReturnValue(of(mockAxiosResponse(product)));

    const result = await adapter.createProduct(data);
    expect(result).toEqual(product);
    expect(httpService.post).toHaveBeenCalledWith(expect.stringContaining('/products'), data);
  });

  it('should update product', async () => {
    const data = { name: 'U' };
    const product = { id: '1' } as any;
    httpService.put.mockReturnValue(of(mockAxiosResponse(product)));

    const result = await adapter.updateProduct('1', data);
    expect(result).toEqual(product);
    expect(httpService.put).toHaveBeenCalledWith(expect.stringContaining('/products/1'), data);
  });

  it('should delete product', async () => {
    httpService.delete.mockReturnValue(of(mockAxiosResponse({})));
    await adapter.deleteProduct('1');
    expect(httpService.delete).toHaveBeenCalledWith(expect.stringContaining('/products/1'));
  });

  it('should list orders', async () => {
    const orders = { data: [] };
    httpService.get.mockReturnValue(of(mockAxiosResponse(orders)));

    const result = await adapter.listOrders({ status: 'pending' });
    expect(result).toEqual(orders);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/orders'), { params: { status: 'pending' } });
  });

  it('should get order', async () => {
    const order = { id: '1' } as any;
    httpService.get.mockReturnValue(of(mockAxiosResponse(order)));

    const result = await adapter.getOrder('1');
    expect(result).toEqual(order);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/orders/1'));
  });

  it('should create order', async () => {
    const data = { items: [] };
    const order = { id: '1' } as any;
    httpService.post.mockReturnValue(of(mockAxiosResponse(order)));

    const result = await adapter.createOrder(data);
    expect(result).toEqual(order);
    expect(httpService.post).toHaveBeenCalledWith(expect.stringContaining('/orders'), data);
  });

  it('should pay order', async () => {
    const data = { method: 'card' };
    httpService.post.mockReturnValue(of(mockAxiosResponse({ success: true })));

    const result = await adapter.payOrder('1', data);
    expect(result).toEqual({ success: true });
    expect(httpService.post).toHaveBeenCalledWith(expect.stringContaining('/orders/1/pay'), data);
  });

  it('should get metrics', async () => {
    httpService.get.mockReturnValue(of(mockAxiosResponse({ total: 100 })));
    const result = await adapter.getMetrics();
    expect(result).toEqual({ total: 100 });
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/analytics/metrics'));
  });

  it('should get revenue', async () => {
    httpService.get.mockReturnValue(of(mockAxiosResponse([])));
    const result = await adapter.getRevenue('daily');
    expect(result).toEqual([]);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/analytics/revenue'), { params: { period: 'daily' } });
  });

  it('should get category sales', async () => {
    httpService.get.mockReturnValue(of(mockAxiosResponse([])));
    const result = await adapter.getCategorySales();
    expect(result).toEqual([]);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/analytics/categories'));
  });

  it('should get top products', async () => {
    httpService.get.mockReturnValue(of(mockAxiosResponse([])));
    const result = await adapter.getTopProducts(5);
    expect(result).toEqual([]);
    expect(httpService.get).toHaveBeenCalledWith(expect.stringContaining('/analytics/top-products'), { params: { limit: 5 } });
  });
});
