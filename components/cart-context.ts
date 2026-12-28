"use client";

import { createContext, useContext } from "react";
import type { Product } from "@/lib/catalog-data";
import type { CartItem } from "@/lib/cart";

export type AddItemOptions = {
  quantity?: number;
  openDrawer?: boolean;
  silent?: boolean;
};

export type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  total: number;
  drawerOpen: boolean;
  orderOpen: boolean;
  toastMessage: string | null;
  addedProductId: string | null;
  addItem: (product: Product, options?: AddItemOptions) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  openOrder: () => void;
  closeOrder: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return context;
}
