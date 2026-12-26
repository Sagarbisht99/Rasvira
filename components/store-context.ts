"use client";

import { createContext, useContext } from "react";

export type AddItemOptions = {
  quantity?: number;
  openDrawer?: boolean;
  silent?: boolean;
};

export type StoreContextValue = {
  bag: Record<string, number>;
  bagCount: number;
  drawerOpen: boolean;
  toastMessage: string | null;
  addedProductId: string | null;
  addItem: (productId: string, options?: AddItemOptions) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  clearBag: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
};

export const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside a StoreProvider");
  }
  return context;
}
