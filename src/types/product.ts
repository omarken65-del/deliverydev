export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'fresh' | 'prepared';
  inStock: boolean;
  weight?: string;
  features?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}