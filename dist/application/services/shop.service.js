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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopService = void 0;
const common_1 = require("@nestjs/common");
let ShopService = class ShopService {
    constructor(shopRepo) {
        this.shopRepo = shopRepo;
    }
    // Products
    async listProducts() {
        return this.shopRepo.listProducts();
    }
    async getProduct(id) {
        return this.shopRepo.getProduct(id);
    }
    async createProduct(data) {
        return this.shopRepo.createProduct(data);
    }
    async updateProduct(id, data) {
        return this.shopRepo.updateProduct(id, data);
    }
    async deleteProduct(id) {
        return this.shopRepo.deleteProduct(id);
    }
    // Orders
    async listOrders(filters) {
        return this.shopRepo.listOrders(filters);
    }
    async getOrder(id) {
        return this.shopRepo.getOrder(id);
    }
    async createOrder(data) {
        return this.shopRepo.createOrder(data);
    }
    async payOrder(id, paymentData) {
        return this.shopRepo.payOrder(id, paymentData);
    }
    // Analytics
    async getMetrics() {
        return this.shopRepo.getMetrics();
    }
    async getRevenue(period) {
        return this.shopRepo.getRevenue(period);
    }
    async getCategorySales() {
        return this.shopRepo.getCategorySales();
    }
    async getTopProducts(limit) {
        return this.shopRepo.getTopProducts(limit);
    }
};
exports.ShopService = ShopService;
exports.ShopService = ShopService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('IShopRepository')),
    __metadata("design:paramtypes", [Object])
], ShopService);
