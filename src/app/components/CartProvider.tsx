"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { books } from "../data/books";

type CartItems = Record<string, number>;

type CartContextValue = {
  items: CartItems;
  hydrated: boolean;
  addItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "folio-cart";

function isCartItems(value: unknown): value is CartItems {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  return Object.entries(value).every(
    ([id, quantity]) =>
      books.some((book) => book.id === id) &&
      typeof quantity === "number" &&
      Number.isInteger(quantity) &&
      quantity > 0,
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItems>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const storedCart = window.localStorage.getItem(storageKey);

      if (storedCart) {
        const parsedCart: unknown = JSON.parse(storedCart);
        if (isCartItems(parsedCart)) {
          setItems(parsedCart);
        } else {
          console.error("Saved cart data is invalid and has been discarded.");
        }
      }

      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(storageKey, JSON.stringify(items));
    }
  }, [hydrated, items]);

  const addItem = useCallback((id: string) => {
    setItems((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1) {
      return;
    }
    setItems((current) => (current[id] ? { ...current, [id]: quantity } : current));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ items, hydrated, addItem, setQuantity, removeItem }),
    [items, hydrated, addItem, setQuantity, removeItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
