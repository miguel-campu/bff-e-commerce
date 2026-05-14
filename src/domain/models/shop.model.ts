export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string;
}

export interface Order {
  id: string;
  orderNumber?: string;
  customerId: string;
  customerName?: string;
  customerEmail?: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: Date;
}

export interface OrderItem {
  id?: string;
  orderId?: string;
  productId: string;
  productName?: string;
  quantity: number;
  unitPrice: number;
}
