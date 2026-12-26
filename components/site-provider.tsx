"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Collection, Product } from "@/lib/catalog-data";
import type { SiteIdentity } from "@/lib/site-data";

type SiteContextValue = {
  site: SiteIdentity;
  collections: Collection[];
  deal: Product | null;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({
  site,
  collections,
  deal,
  children,
}: {
  site: SiteIdentity;
  collections: Collection[];
  deal: Product | null;
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ site, collections, deal }),
    [site, collections, deal],
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used inside a SiteProvider");
  }
  return context;
}
