export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export interface Availability {
  status: StockStatus;
  availableToSell: boolean;
  displayLabel: string;
  showExactCount: boolean;
}

export interface ProductImage {
  src: string;
  alt: string;
  label?: string;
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

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: CategoryId;
  startingPrice: number;
  image: ProductImage;
  gallery: ProductImage[];
  variants: ProductVariant[];
  featured?: boolean;
}

export type CategoryId = 'robotics-kits' | 'electronics' | 'components';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: Array<{
    label: string;
    description: string;
    href: string;
  }>;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}
