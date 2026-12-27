export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DeliverySlot {
  id: string;
  date: string;
  timeWindow: string;
  available: boolean;
}
