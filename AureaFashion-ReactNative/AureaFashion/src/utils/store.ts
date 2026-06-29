import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CartItem {
  id: number;
  name: string;
  brand: string;
  price: number;
  emoji: string;
  size: string;
  colorHex: string;
  colorLabel: string;
  qty: number;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: number[];
  cartTotal: number;
  cartCount: number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number, size: string) => void;
  updateQty: (id: number, size: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: number) => void;
  isWishlisted: (id: number) => boolean;
}

const CART_KEY = '@aurea_cart';
const WISH_KEY = '@aurea_wishlist';

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  // Load persisted state on mount
  useEffect(() => {
    (async () => {
      try {
        const [c, w] = await Promise.all([
          AsyncStorage.getItem(CART_KEY),
          AsyncStorage.getItem(WISH_KEY),
        ]);
        if (c) setCart(JSON.parse(c));
        if (w) setWishlist(JSON.parse(w));
      } catch {}
    })();
  }, []);

  // Persist cart
  useEffect(() => {
    AsyncStorage.setItem(CART_KEY, JSON.stringify(cart)).catch(() => {});
  }, [cart]);

  // Persist wishlist
  useEffect(() => {
    AsyncStorage.setItem(WISH_KEY, JSON.stringify(wishlist)).catch(() => {});
  }, [wishlist]);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id && c.size === item.size);
      if (existing) {
        return prev.map(c =>
          c.id === item.id && c.size === item.size ? { ...c, qty: c.qty + 1 } : c,
        );
      }
      return [...prev, item];
    });
  }, []);

  const removeFromCart = useCallback((id: number, size: string) => {
    setCart(prev => prev.filter(c => !(c.id === id && c.size === size)));
  }, []);

  const updateQty = useCallback((id: number, size: string, delta: number) => {
    setCart(prev =>
      prev
        .map(c => (c.id === id && c.size === size ? { ...c, qty: c.qty + delta } : c))
        .filter(c => c.qty > 0),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    AsyncStorage.removeItem(CART_KEY).catch(() => {});
  }, []);

  const toggleWishlist = useCallback((id: number) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id],
    );
  }, []);

  const isWishlisted = useCallback(
    (id: number) => wishlist.includes(id),
    [wishlist],
  );

  return (
    <StoreContext.Provider
      value={{ cart, wishlist, cartTotal, cartCount, addToCart, removeFromCart, updateQty, clearCart, toggleWishlist, isWishlisted }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextType {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
