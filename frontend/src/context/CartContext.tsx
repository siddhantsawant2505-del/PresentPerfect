'use client';

import React, { createContext, useContext, useState, useSyncExternalStore } from 'react';
import { CartItem, Gift } from '@/types';

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (gift: Gift | CartItem, qty?: number) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  clearCart: () => void;
  toasts: { id: string; message: string }[];
  showToast: (message: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'presentPerfectCart';
const LEGACY_CART_KEY = 'cart';
const CART_EVENT = 'presentperfect-cart-change';
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null | undefined = undefined;
let cachedCart: CartItem[] = EMPTY_CART;

function readCartSnapshot(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_CART;
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) return cachedCart;
    cachedRaw = raw;
    if (!raw) {
      cachedCart = EMPTY_CART;
      return cachedCart;
    }
    const parsed: unknown = JSON.parse(raw);
    cachedCart = Array.isArray(parsed) ? (parsed as CartItem[]) : EMPTY_CART;
    return cachedCart;
  } catch (e) {
    console.warn('Failed to load cart from localStorage', e);
    return cachedCart;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribeToCart(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handleChange = () => onStoreChange();
  window.addEventListener('storage', handleChange);
  window.addEventListener(CART_EVENT, handleChange);
  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(CART_EVENT, handleChange);
  };
}

function writeCartSnapshot(newCart: CartItem[]): void {
  const serialized = JSON.stringify(newCart);
  cachedRaw = serialized;
  cachedCart = newCart;
  try {
    localStorage.setItem(CART_STORAGE_KEY, serialized);
    localStorage.setItem(LEGACY_CART_KEY, serialized);
  } catch (e) {
    console.warn('Failed to save cart to localStorage', e);
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CART_EVENT));
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(subscribeToCart, readCartSnapshot, getServerCartSnapshot);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: string; message: string }[]>([]);

  const showToast = (message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToCart = (item: Gift | CartItem, qty: number = 1) => {
    const existing = cart.find((i) => i.id === item.id);
    const updated: CartItem[] = existing
      ? cart.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + qty } : i))
      : [
          ...cart,
          {
            id: item.id,
            name: item.name,
            price: Number(item.price),
            image: item.image,
            quantity: qty,
            category: 'category' in item ? item.category : undefined,
          },
        ];

    writeCartSnapshot(updated);
    showToast(`"${item.name}" placed into your gift box.`);
  };

  const removeFromCart = (id: number) => {
    writeCartSnapshot(cart.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    const updated = cart
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    writeCartSnapshot(updated);
  };

  const clearCart = () => {
    writeCartSnapshot(EMPTY_CART);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toasts,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
