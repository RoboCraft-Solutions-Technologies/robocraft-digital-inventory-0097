'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem } from '../data/types';

const STORAGE_KEY = 'robocraft-bag';

interface CartContextValue {
  items: CartItem[];
  count: number;
  add: (productId: string, variantId: string, quantity?: number) => void;
  setQuantity: (productId: string, variantId: string, quantity: number) => void;
  remove: (productId: string, variantId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (item): item is CartItem =>
                typeof item === 'object' &&
                item !== null &&
                typeof (item as CartItem).productId === 'string' &&
                typeof (item as CartItem).variantId === 'string' &&
                typeof (item as CartItem).quantity === 'number' &&
                (item as CartItem).quantity > 0
            )
          );
        }
      }
    } catch {
      // Ignore malformed bag storage and start empty.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable (private mode); in-memory bag still works.
    }
  }, [items, hydrated]);

  const add = useCallback((productId: string, variantId: string, quantity = 1) => {
    setItems((current) => {
      const existing = current.find(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (existing) {
        return current.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...current, { productId, variantId, quantity }];
    });
  }, []);

  const setQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      setItems((current) =>
        quantity <= 0
          ? current.filter(
              (item) => !(item.productId === productId && item.variantId === variantId)
            )
          : current.map((item) =>
              item.productId === productId && item.variantId === variantId
                ? { ...item, quantity }
                : item
            )
      );
    },
    []
  );

  const remove = useCallback((productId: string, variantId: string) => {
    setItems((current) =>
      current.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      add,
      setQuantity,
      remove,
      clear,
    }),
    [items, add, setQuantity, remove, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
