"use client";

import { useEnquiry } from "./enquiry-context";
import { ArrowUpRight } from "./ui";

type EnquiryButtonProps = {
  productName?: string;
  label?: string;
  className?: string;
};

export function EnquiryButton({
  productName,
  label = "Ask for price",
  className = "btn btn-primary",
}: EnquiryButtonProps) {
  const { openEnquiry } = useEnquiry();

  return (
    <button
      type="button"
      className={className}
      onClick={() => openEnquiry(productName)}
    >
      {label}
      <ArrowUpRight className="btn-icon arrow-icon" aria-hidden="true" />
    </button>
  );
}
