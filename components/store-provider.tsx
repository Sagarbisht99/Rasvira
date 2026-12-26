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
import { getProductById } from "@/lib/catalog-data";
import { OrderDrawer } from "./order-drawer";
import {
  StoreContext,
  type AddItemOptions,
  type StoreContextValue,
} from "./store-context";
import { CheckIcon } from "./ui";

const STORAGE_KEY = "rasvira-bag-v1";
const SYNC_EVENT = "rasvira:bag-updated";
const EMPTY_BAG = "{}";

/* Keeps the bag working for the visit even when storage is blocked. */
const memoryBag = { raw: EMPTY_BAG };

function readBagRaw(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_BAG;
  } catch {
    return memoryBag.raw;
  }
}

function parseBag(raw: string): Record<string, number> {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const clean: Record<string, number> = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value > 0 &&
        getProductById(id)
      ) {
        clean[id] = Math.min(99, Math.floor(value));
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function subscribeBag(callback: () => void) {
  window.addEventListener(SYNC_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SYNC_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getServerSnapshot() {
  return EMPTY_BAG;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const bagRaw = useSyncExternalStore(
    subscribeBag,
    readBagRaw,
    getServerSnapshot,
  );
  const bag = useMemo(() => parseBag(bagRaw), [bagRaw]);

  const [drawerOpen, setDrawerOpen] = useState(false);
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

  const commitBag = useCallback(
    (update: (current: Record<string, number>) => Record<string, number>) => {
      const current = parseBag(readBagRaw());
      const next = update(current);
      const serialized = JSON.stringify(next);
      memoryBag.raw = serialized;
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
    (productId: string, options?: AddItemOptions) => {
      const product = getProductById(productId);
      if (!product) return;
      const quantity = Math.max(1, options?.quantity ?? 1);

      commitBag((previous) => ({
        ...previous,
        [productId]: Math.min(99, (previous[productId] ?? 0) + quantity),
      }));

      setAddedProductId(productId);
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
      addedTimerRef.current = window.setTimeout(
        () => setAddedProductId(null),
        1700,
      );

      if (options?.openDrawer) {
        setToastMessage(null);
        setDrawerOpen(true);
        return;
      }

      if (options?.silent) return;

      setToastMessage(
        `${product.name}${quantity > 1 ? ` × ${quantity}` : ""} added to your bulk list`,
      );
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(
        () => setToastMessage(null),
        3600,
      );
    },
    [commitBag],
  );

  const updateQuantity = useCallback(
    (productId: string, delta: number) => {
      commitBag((previous) => {
        const nextQuantity = (previous[productId] ?? 0) + delta;
        const next = { ...previous };
        if (nextQuantity <= 0) {
          delete next[productId];
        } else {
          next[productId] = Math.min(99, nextQuantity);
        }
        return next;
      });
    },
    [commitBag],
  );

  const removeItem = useCallback(
    (productId: string) => {
      commitBag((previous) => {
        const next = { ...previous };
        delete next[productId];
        return next;
      });
    },
    [commitBag],
  );

  const clearBag = useCallback(() => {
    commitBag(() => ({}));
  }, [commitBag]);

  const openDrawer = useCallback(() => {
    setToastMessage(null);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const bagCount = useMemo(
    () => Object.values(bag).reduce((sum, quantity) => sum + quantity, 0),
    [bag],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      bag,
      bagCount,
      drawerOpen,
      toastMessage,
      addedProductId,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      openDrawer,
      closeDrawer,
    }),
    [
      bag,
      bagCount,
      drawerOpen,
      toastMessage,
      addedProductId,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
      openDrawer,
      closeDrawer,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <OrderDrawer />

      {toastMessage ? (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-icon" aria-hidden="true">
            <CheckIcon />
          </span>
          <span className="toast-message">{toastMessage}</span>
          <button type="button" className="toast-action" onClick={openDrawer}>
            View list
          </button>
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}
