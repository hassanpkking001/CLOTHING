export type ProductCategory = 'Suits' | 'Pant Coats' | 'Baggy Pants';

export type FitProfile = 'Tailored' | 'Structured' | 'Relaxed Wide';

export interface ProductColorway {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: ProductCategory;
  fit: FitProfile;
  price: number;
  compareAtPrice?: number;
  fabric: string;
  weightGsm: string;
  shortDescription: string;
  description: string;
  image: string;
  imageFocus?: string;
  availability: 'In Stock' | 'Limited Run';
  sizes: string[];
  colorways: ProductColorway[];
  specs: ProductSpec[];
  care: string[];
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  sku: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  size: string;
  colorway: string;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: 'Card' | 'Cash on Delivery';
  cardLast4?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  status: string;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'shop'; category?: ProductCategory | 'All'; query?: string }
  | { page: 'product'; slug: string }
  | { page: 'about' }
  | { page: 'services' }
  | { page: 'faq' }
  | { page: 'contact' }
  | { page: 'checkout' };
