import { Role, OrderStatus, DeliveryStatus } from '@prisma/client';

export interface UserSession {
  id: string;
  name?: string | null;
  email: string;
  role: Role;
  image?: string | null;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CartState {
  restaurantId: string | null;
  restaurantName: string | null;
  items: CartItem[];
  totalAmount: number;
}
