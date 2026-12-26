"use client";

import { createContext, useContext } from "react";

export type EnquiryContextValue = {
  isOpen: boolean;
  productName: string;
  openEnquiry: (productName?: string) => void;
  closeEnquiry: () => void;
};

export const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used inside an EnquiryProvider");
  }
  return context;
}
