"use client";

import { useState } from "react";
import type { Product } from "@/lib/catalog-data";
import { useCart } from "./cart-context";
import {
  ArrowRight,
  BagIcon,
  CheckIcon,
  MinusIcon,
  PlusIcon,
} from "./ui";

type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  label = "Quantity",
  className = "qty-stepper",
}: QuantityStepperProps) {
  return (
    <div className={className} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <MinusIcon />
      </button>
      <span aria-live="polite" aria-label={`${label}: ${value}`}>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <PlusIcon />
      </button>
    </div>
  );
}

type ProductBuyControlsProps = {
  product: Product;
  variant?: "card" | "shelf" | "spot" | "side";
  label?: string;
  addedLabel?: string;
  max?: number;
};

const VARIANT_BUTTON: Record<NonNullable<ProductBuyControlsProps["variant"]>, string> = {
  card: "prod-add",
  shelf: "shelf-enquiry-btn",
  spot: "home-hero-spot-add",
  side: "side-product-add",
};

export function ProductBuyControls({
  product,
  variant = "card",
  label = "Add to cart",
  addedLabel = "Added",
  max = 99,
}: ProductBuyControlsProps) {
  const { addItem, addedProductId } = useCart();
  const [quantity, setQuantity] = useState(1);
  const isAdded = addedProductId === product.id;

  const handleAdd = () => {
    addItem(product, { quantity });
    setQuantity(1);
  };

  return (
    <div className={`cart-buy cart-buy-${variant}`}>
      <QuantityStepper
        value={quantity}
        onChange={setQuantity}
        max={max}
        label={`${product.name} quantity`}
        className="qty-stepper cart-buy-stepper"
      />
      <button
        type="button"
        className={`${VARIANT_BUTTON[variant]} ${isAdded ? "is-added" : ""}`}
        onClick={handleAdd}
        aria-label={`Add ${product.name} to cart`}
      >
        {isAdded ? (
          <CheckIcon className="btn-icon" aria-hidden="true" />
        ) : (
          <BagIcon className="btn-icon" aria-hidden="true" />
        )}
        <span>{isAdded ? addedLabel : label}</span>
      </button>
    </div>
  );
}

export function ProductDetailBuy({ product }: { product: Product }) {
  const { addItem, goToCheckout, addedProductId } = useCart();
  const [quantity, setQuantity] = useState(1);
  const isAdded = addedProductId === product.id;

  const handleAdd = () => {
    addItem(product, { quantity });
  };

  const handleOrderNow = () => {
    addItem(product, { quantity, silent: true });
    goToCheckout();
  };

  return (
    <div className="pdp-buy">
      <QuantityStepper
        value={quantity}
        onChange={setQuantity}
        label={`${product.name} quantity`}
        className="qty-stepper pdp-qty"
      />
      <button
        type="button"
        className={`btn btn-primary btn-lg pdp-add ${isAdded ? "is-added" : ""}`}
        onClick={handleAdd}
        aria-label={`Add ${product.name} to cart`}
      >
        {isAdded ? (
          <CheckIcon className="btn-icon" aria-hidden="true" />
        ) : (
          <BagIcon className="btn-icon" aria-hidden="true" />
        )}
        <span>{isAdded ? "Added to cart" : "Add to cart"}</span>
      </button>
      <button
        type="button"
        className="btn btn-outline btn-lg pdp-buy-now"
        onClick={handleOrderNow}
      >
        Order now
        <ArrowRight className="btn-icon arrow-icon" aria-hidden="true" />
      </button>
    </div>
  );
}
