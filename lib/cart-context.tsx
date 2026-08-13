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
import { configKey, configuredPrice } from "@/lib/config-price";
import { getProduct } from "@/lib/products-client";
import type { CartConfig, CartLine, Product } from "@/lib/types";

type CartItem = {
  product: Product;
  quantity: number;
  config: CartConfig | undefined;
  linePrice: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  addItem: (handle: string, quantity?: number, config?: CartConfig) => void;
  removeItem: (handle: string, config?: CartConfig) => void;
  setQuantity: (handle: string, quantity: number, config?: CartConfig) => void;
  clear: () => void;
  items: CartItem[];
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "skugga-cart";

function sameLine(line: CartLine, handle: string, config?: CartConfig) {
  return line.handle === handle && configKey(line.config) === configKey(config);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const addItem = useCallback((handle: string, quantity = 1, config?: CartConfig) => {
    setLines((prev) => {
      const existing = prev.findIndex((l) => sameLine(l, handle, config));
      if (existing >= 0) {
        return prev.map((l, i) =>
          i === existing ? { ...l, quantity: l.quantity + quantity } : l,
        );
      }
      return [...prev, { handle, quantity, config }];
    });
  }, []);

  const removeItem = useCallback((handle: string, config?: CartConfig) => {
    setLines((prev) => prev.filter((l) => !sameLine(l, handle, config)));
  }, []);

  const setQuantity = useCallback((handle: string, quantity: number, config?: CartConfig) => {
    if (quantity <= 0) {
      setLines((prev) => prev.filter((l) => !sameLine(l, handle, config)));
      return;
    }
    setLines((prev) =>
      prev.map((l) => (sameLine(l, handle, config) ? { ...l, quantity } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const items = useMemo(
    () =>
      lines
        .map((line) => {
          const product = getProduct(line.handle);
          if (!product) return null;
          const unit = configuredPrice(product, line.config);
          return {
            product,
            quantity: line.quantity,
            config: line.config,
            linePrice: unit * line.quantity,
          };
        })
        .filter((x): x is CartItem => Boolean(x)),
    [lines],
  );

  const count = useMemo(() => items.reduce((sum, i) => i.quantity + sum, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.linePrice, 0), [items]);

  const value = useMemo(
    () => ({
      lines,
      count,
      subtotal,
      addItem,
      removeItem,
      setQuantity,
      clear,
      items,
    }),
    [lines, count, subtotal, addItem, removeItem, setQuantity, clear, items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
