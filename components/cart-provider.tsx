"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/catalog-data";
import {
  cartSubtotal,
  toCartProduct,
  type CartItem,
} from "@/lib/cart";
import { CartDrawer } from "./cart-drawer";
import {
  CartContext,
  type AddItemOptions,
  type CartContextValue,
} from "./cart-context";
import { OrderModal } from "./order-modal";
import { CheckIcon } from "./ui";

const STORAGE_KEY = "rasvira-cart-v1";
const SYNC_EVENT = "rasvira:cart-updated";
const EMPTY_CART = "[]";
const MAX_QUANTITY = 99;

/* Keeps the cart working for the visit even when storage is blocked. */
const memoryCart = { raw: EMPTY_CART };

function readCartRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_CART;
  } catch {
    return memoryCart.raw;
  }
}

function readNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}

function parseCart(raw: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const clean: CartItem[] = [];

    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const item = entry as Partial<CartItem>;
      if (
        typeof item.id !== "string" ||
        typeof item.slug !== "string" ||
        typeof item.name !== "string" ||
        typeof item.image !== "string" ||
        typeof item.weight !== "string" ||
        typeof item.quantity !== "number" ||
        !Number.isFinite(item.quantity) ||
        seen.has(item.id)
      ) {
        continue;
      }
      const quantity = Math.min(MAX_QUANTITY, Math.floor(item.quantity));
      if (quantity <= 0) continue;

      seen.add(item.id);
      clean.push({
        id: item.id,
        slug: item.slug,
        name: item.name,
        image: item.image,
        imageAlt:
          typeof item.imageAlt === "string" && item.imageAlt
            ? item.imageAlt
            : item.name,
        weight: item.weight,
        meta: typeof item.meta === "string" ? item.meta : undefined,
        price: readNumber(item.price),
        mrp: readNumber(item.mrp),
        quantity,
      });
    }
    return clean;
  } catch {
    return [];
  }
}

function subscribeCart(callback: () => void) {
  window.addEventListener(SYNC_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SYNC_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getServerSnapshot() {
  return EMPTY_CART;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const cartRaw = useSyncExternalStore(
    subscribeCart,
    readCartRaw,
    getServerSnapshot,
  );
  const items = useMemo(() => parseCart(cartRaw), [cartRaw]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    };
  }, []);

  const commitCart = useCallback(
    (update: (current: CartItem[]) => CartItem[]) => {
      const current = parseCart(readCartRaw());
      const next = update(current);
      const serialized = JSON.stringify(next);
      memoryCart.raw = serialized;
      try {
        window.localStorage.setItem(STORAGE_KEY, serialized);
      } catch {
        /* Storage can be unavailable in private modes — memory keeps it. */
      }
      window.dispatchEvent(new Event(SYNC_EVENT));
    },
    [],
  );

  const addItem = useCallback(
    (product: Product, options?: AddItemOptions) => {
      const quantity = Math.max(
        1,
        Math.min(MAX_QUANTITY, Math.floor(options?.quantity ?? 1)),
      );
      const snapshot = toCartProduct(product);

      commitCart((previous) => {
        const existing = previous.find((item) => item.id === product.id);
        if (existing) {
          return previous.map((item) =>
            item.id === product.id
              ? {
                  ...item,
                  ...snapshot,
                  quantity: Math.min(MAX_QUANTITY, item.quantity + quantity),
                }
              : item,
          );
        }
        return [...previous, { ...snapshot, quantity }];
      });

      setAddedProductId(product.id);
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
      addedTimerRef.current = window.setTimeout(
        () => setAddedProductId(null),
        1700,
      );

      if (options?.openDrawer) {
        setToastMessage(null);
        setOrderOpen(false);
        setDrawerOpen(true);
        return;
      }

      if (options?.silent) return;

      setToastMessage(
        `${product.name}${quantity > 1 ? ` × ${quantity}` : ""} added to your cart`,
      );
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(
        () => setToastMessage(null),
        3600,
      );
    },
    [commitCart],
  );

  const updateQuantity = useCallback(
    (productId: string, delta: number) => {
      commitCart((previous) =>
        previous
          .map((item) =>
            item.id === productId
              ? {
                  ...item,
                  quantity: Math.min(
                    MAX_QUANTITY,
                    item.quantity + Math.trunc(delta),
                  ),
                }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [commitCart],
  );

  const removeItem = useCallback(
    (productId: string) => {
      commitCart((previous) => previous.filter((item) => item.id !== productId));
    },
    [commitCart],
  );

  const clearCart = useCallback(() => {
    commitCart(() => []);
  }, [commitCart]);

  const openDrawer = useCallback(() => {
    setToastMessage(null);
    setOrderOpen(false);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const openOrder = useCallback(() => {
    if (parseCart(readCartRaw()).length === 0) return;
    setToastMessage(null);
    setDrawerOpen(false);
    setOrderOpen(true);
  }, []);

  const closeOrder = useCallback(() => setOrderOpen(false), []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );
  const subtotal = useMemo(() => cartSubtotal(items), [items]);
  const total = subtotal;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      total,
      drawerOpen,
      orderOpen,
      toastMessage,
      addedProductId,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      openOrder,
      closeOrder,
    }),
    [
      items,
      itemCount,
      subtotal,
      total,
      drawerOpen,
      orderOpen,
      toastMessage,
      addedProductId,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      openOrder,
      closeOrder,
    ],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      <OrderModal />

      {toastMessage ? (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-icon" aria-hidden="true">
            <CheckIcon />
          </span>
          <span className="toast-message">{toastMessage}</span>
          <button type="button" className="toast-action" onClick={openDrawer}>
            View cart
          </button>
        </div>
      ) : null}
    </CartContext.Provider>
  );
}
