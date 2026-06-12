export interface Product {
  id: number;
  name: string;
  category: 'vetements' | 'bien-etre' | 'accessoires';
  price: number;
  image: string;
  options: string[];
  optionLabel: string;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption: string;
}

export interface DeliveryInfo {
  name: string;
  phone: string;
  address: string;
}
