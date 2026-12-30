import { categories, products } from './catalogue';
import type { Availability, CategoryId, Product, ProductVariant } from './types';

export const LOW_STOCK_THRESHOLD = 5;

export function publicAvailability(
  onHand: number,
  reserved: number,
  threshold = LOW_STOCK_THRESHOLD
): Availability {
  const available = Math.max(0, onHand - reserved);
  if (available === 0) {
    return { status: 'OUT_OF_STOCK', availableToSell: false, displayLabel: 'Out of stock', showExactCount: true };
  }
  if (available <= threshold) {
    return { status: 'LOW_STOCK', availableToSell: true, displayLabel: `Only ${available} left`, showExactCount: true };
  }
  return { status: 'IN_STOCK', availableToSell: true, displayLabel: 'In stock', showExactCount: false };
}

export const formatPrice = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

/** Async repository boundary: replace bodies with real API calls when available. */
export const catalogueRepository = {
  async listProducts(): Promise<Product[]> {
    return products;
  },
  async getProductBySlug(slug: string): Promise<Product | null> {
    return products.find((product) => product.slug === slug) ?? null;
  },
  async getProductById(id: string): Promise<Product | null> {
    return products.find((product) => product.id === id) ?? null;
  },
  async listCategories() {
    return categories;
  },
  async getRelatedProducts(slug: string, limit = 3): Promise<Product[]> {
    const current = products.find((product) => product.slug === slug);
    if (!current) return products.slice(0, limit);
    const sameCategory = products.filter(
      (product) => product.slug !== slug && product.category === current.category
    );
    const others = products.filter(
      (product) => product.slug !== slug && product.category !== current.category
    );
    return [...sameCategory, ...others].slice(0, limit);
  },
};

export function findVariant(product: Product, variantId: string): ProductVariant | undefined {
  return product.variants.find((variant) => variant.id === variantId);
}

export function filterProducts(options: {
  category?: CategoryId | 'all';
  query?: string;
  inStockOnly?: boolean;
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'name';
}): Product[] {
  const { category = 'all', query = '', inStockOnly = false, sort = 'featured' } = options;
  const q = query.trim().toLowerCase();
  let result = products.filter((product) => {
    if (category !== 'all' && product.category !== category) return false;
    if (inStockOnly && !product.variants.some((v) => v.onHand - v.reserved > 0)) return false;
    if (!q) return true;
    return (
      product.name.toLowerCase().includes(q) ||
      product.tagline.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.specs.some((spec) => spec.value.toLowerCase().includes(q))
    );
  });

  if (sort === 'price-asc') result = [...result].sort((a, b) => a.startingPrice - b.startingPrice);
  if (sort === 'price-desc') result = [...result].sort((a, b) => b.startingPrice - a.startingPrice);
  if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  return result;
}
