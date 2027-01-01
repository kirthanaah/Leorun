export type ClubId = 'argentina' | 'barcelona' | 'inter-miami';

export type ProductCategory = 'jersey' | 'boots';

export type KitEdition = 'home' | 'away' | 'third';

export type JerseyPattern = 'stripes' | 'split' | 'solid' | 'pinstripe' | 'sash' | 'hoops';

export type BootSurface = 'FG' | 'AG' | 'SG' | 'TF';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface KitVisual {
  primary: string;
  secondary: string;
  trim: string;
  text: string;
  pattern: JerseyPattern;
}

export interface BootVisual {
  upper: string;
  accent: string;
  soleplate: string;
  collar: string;
  surface: BootSurface;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  club: ClubId;
  clubLabel: string;
  category: ProductCategory;
  categoryLabel: string;
  line: string;
  season: string;
  name: string;
  subtitle: string;
  price: number;
  image?: string;
  imageAlt: string;
  edition?: KitEdition;
  availability: string;
  sizes: string[];
  accentHex: string;
  description: string;
  specs: ProductSpec[];
  customizable?: boolean;
  kitVisual?: KitVisual;
  bootVisual?: BootVisual;
}

export interface CustomPrint {
  name: string;
  number: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  clubLabel: string;
  category: ProductCategory;
  size: string;
  price: number;
  quantity: number;
  image?: string;
  club: ClubId;
  edition?: KitEdition;
  kitVisual?: KitVisual;
  bootVisual?: BootVisual;
  customPrint?: CustomPrint;
}

export type PaymentMethod = 'card' | 'cod';

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoApplied?: string;
}
