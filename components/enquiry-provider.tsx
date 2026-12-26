"use client";

import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { EnquiryContext } from "./enquiry-context";
import { EnquiryModal } from "./enquiry-modal";

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productName, setProductName] = useState("");

  const openEnquiry = useCallback((name?: string) => {
    setProductName(name?.trim() ?? "");
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, productName, openEnquiry, closeEnquiry }),
    [isOpen, productName, openEnquiry, closeEnquiry],
  );

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal />
    </EnquiryContext.Provider>
  );
}
