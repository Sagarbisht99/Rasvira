"use client";

import { useStore } from "./store-context";
import { BagIcon, CheckIcon, PlusIcon } from "./ui";

type AddToBagButtonProps = {
  productId: string;
  label?: string;
  addedLabel?: string;
  className?: string;
  icon?: "bag" | "plus" | "none";
  quantity?: number;
  openDrawer?: boolean;
};

export function AddToBagButton({
  productId,
  label = "Add to bulk list",
  addedLabel = "Added to list",
  className = "btn btn-primary",
  icon = "bag",
  quantity = 1,
  openDrawer = false,
}: AddToBagButtonProps) {
  const { addItem, addedProductId } = useStore();
  const isAdded = !openDrawer && addedProductId === productId;

  return (
    <button
      type="button"
      className={`${className} ${isAdded ? "is-added" : ""}`}
      onClick={() => addItem(productId, { quantity, openDrawer })}
    >
      {isAdded ? (
        <CheckIcon className="btn-icon" aria-hidden="true" />
      ) : icon === "bag" ? (
        <BagIcon className="btn-icon" aria-hidden="true" />
      ) : icon === "plus" ? (
        <PlusIcon className="btn-icon" aria-hidden="true" />
      ) : null}
      <span>{isAdded ? addedLabel : label}</span>
    </button>
  );
}
