"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoBackendAdapter = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
let GoBackendAdapter = class GoBackendAdapter {
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.baseUrl = this.configService.get('GO_BACKEND_URL', 'http://localhost:8081');
    }
    // User methods
    async login(credentials) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/auth/login`, credentials));
        return data;
    }
    async register(userData) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/auth/register`, userData));
        return data;
    }
    async listUsers() {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/users`));
        return data;
    }
    async getUser(id) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/users/${id}`));
        return data;
    }
    async createUser(userData) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/users`, userData));
        return data;
    }
    async updateUser(id, userData) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.put(`${this.baseUrl}/users/${id}`, userData));
        return data;
    }
    async deleteUser(id) {
        await (0, rxjs_1.firstValueFrom)(this.httpService.delete(`${this.baseUrl}/users/${id}`));
    }
    // Product methods
    async listProducts() {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/products`));
        return data;
    }
    async getProduct(id) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/products/${id}`));
        return data;
    }
    async createProduct(productData) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/products`, productData));
        return data;
    }
    async updateProduct(id, productData) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.put(`${this.baseUrl}/products/${id}`, productData));
        return data;
    }
    async deleteProduct(id) {
        await (0, rxjs_1.firstValueFrom)(this.httpService.delete(`${this.baseUrl}/products/${id}`));
    }
    // Order methods
    async listOrders(filters) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/orders`, { params: filters }));
        return data;
    }
    async getOrder(id) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/orders/${id}`));
        return data;
    }
    async createOrder(orderData) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/orders`, orderData));
        return data;
    }
    async payOrder(id, paymentData) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.baseUrl}/orders/${id}/pay`, paymentData));
        return data;
    }
    // Analytics methods
    async getMetrics() {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/analytics/metrics`));
        return data;
    }
    async getRevenue(period) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/analytics/revenue`, { params: { period } }));
        return data;
    }
    async getCategorySales() {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/analytics/categories`));
        return data;
    }
    async getTopProducts(limit) {
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/analytics/top-products`, { params: { limit } }));
        return data;
    }
};
exports.GoBackendAdapter = GoBackendAdapter;
exports.GoBackendAdapter = GoBackendAdapter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], GoBackendAdapter);
