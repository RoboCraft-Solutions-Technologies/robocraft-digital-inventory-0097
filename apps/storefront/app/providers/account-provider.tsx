'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Order, User } from '../data/types';

const USER_KEY = 'robocraft-user';
const ORDERS_KEY = 'robocraft-orders';

interface NewOrderInput {
  items: Order['items'];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: Order['address'];
  deliveryMethod: Order['deliveryMethod'];
  paymentLast4: string;
}

interface AccountContextValue {
  user: User | null;
  orders: Order[];
  signIn: (email: string, name?: string) => User;
  signOut: () => void;
  createOrder: (input: NewOrderInput) => Order;
  getOrder: (id: string) => Order | undefined;
}

const AccountContext = createContext<AccountContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(readStorage<User | null>(USER_KEY, null));
    setOrders(readStorage<Order[]>(ORDERS_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors.
    }
  }, [user, orders, hydrated]);

  const signIn = useCallback((email: string, name?: string) => {
    const derivedName = name?.trim() || email.split('@')[0].replace(/[._-]/g, ' ');
    const nextUser: User = {
      id: `usr-${email.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      name: derivedName.replace(/\b\w/g, (char) => char.toUpperCase()),
      email: email.trim().toLowerCase(),
    };
    setUser(nextUser);
    return nextUser;
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const createOrder = useCallback((input: NewOrderInput) => {
    const id = `RC-${Date.now().toString(36).toUpperCase()}`;
    const created = new Date();
    const days = input.deliveryMethod === 'express' ? 2 : 5;
    const estimated = new Date(created.getTime() + days * 86_400_000);
    const order: Order = {
      ...input,
      id,
      createdAt: created.toISOString(),
      status: 'Confirmed',
      estimatedDelivery: estimated.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
    };
    setOrders((current) => [order, ...current]);
    return order;
  }, []);

  const getOrder = useCallback((id: string) => orders.find((order) => order.id === id), [orders]);

  const value = useMemo<AccountContextValue>(
    () => ({ user, orders, signIn, signOut, createOrder, getOrder }),
    [user, orders, signIn, signOut, createOrder, getOrder]
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount(): AccountContextValue {
  const context = useContext(AccountContext);
  if (!context) throw new Error('useAccount must be used within AccountProvider');
  return context;
}
