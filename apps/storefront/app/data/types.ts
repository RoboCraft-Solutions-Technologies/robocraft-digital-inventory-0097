export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
export type CategoryId = 'robotics-kits' | 'electronics' | 'components';

export interface Availability {
  status: StockStatus;
  availableToSell: boolean;
  displayLabel: string;
  showExactCount: boolean;
}

export interface MediaAsset {
  src: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  colour: string;
  swatch: string;
  price: number;
  onHand: number;
  reserved: number;
}

export interface StoryChapter {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: CategoryId;
  startingPrice: number;
  heroDesktop: string;
  heroMobile: string;
  darkHero: string;
  gallery: MediaAsset[];
  variants: ProductVariant[];
  chapters: StoryChapter[];
  specs: Array<{ label: string; value: string }>;
  inTheBox: string[];
  featured?: boolean;
}

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: Array<{ label: string; description: string; href: string }>;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface ResolvedCartItem extends CartItem {
  product: Product;
  variant: ProductVariant;
  availability: Availability;
  lineTotal: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  postalCode: string;
}

export type DeliveryMethod = 'standard' | 'express';

export interface Order {
  id: string;
  createdAt: string;
  items: Array<{
    productId: string;
    productName: string;
    productSlug: string;
    variantId: string;
    variantName: string;
    image: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: ShippingAddress;
  deliveryMethod: DeliveryMethod;
  paymentLast4: string;
  status: 'Confirmed' | 'Packing' | 'Shipped' | 'Out for delivery' | 'Delivered';
  estimatedDelivery: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
