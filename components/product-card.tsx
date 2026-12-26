"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/catalog-data";
import { useStore } from "./store-context";
import { CheckIcon, PlusIcon, StarIcon } from "./ui";

type ProductCardProps = {
  product: Product;
  index?: number;
  compact?: boolean;
};

export function ProductCard({ product, index = 0, compact }: ProductCardProps) {
  const { addItem, addedProductId } = useStore();
  const isAdded = addedProductId === product.id;

  return (
    <article
      className={`prod-card ${compact ? "prod-card-compact" : ""}`}
      data-reveal
      style={{ "--reveal-delay": `${Math.min(index, 7) * 60}ms` } as CSSProperties}
    >
      <Link
        href={`/products/${product.slug}`}
        className="prod-media"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 23vw"
          className="prod-media-img object-contain"
        />
      </Link>

      <div className="prod-body">
        <h3 className="prod-title">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="prod-meta">
          <span>{product.weight}</span>
          <span aria-hidden="true">·</span>
          <span
            className="prod-rating"
            aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}
          >
            <StarIcon aria-hidden="true" />
            <strong>{product.rating.toFixed(1)}</strong>
            <span>({product.reviews})</span>
          </span>
        </p>

        <div className="prod-foot">
          <p className="prod-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.mrp ? <s>{formatPrice(product.mrp)}</s> : null}
          </p>
          <button
            type="button"
            className={`prod-add ${isAdded ? "is-added" : ""}`}
            onClick={() => addItem(product.id)}
            aria-label={`Add ${product.name} to your bulk list for ${formatPrice(product.price)}`}
          >
            {isAdded ? (
              <>
                Added
                <CheckIcon className="prod-add-icon" />
              </>
            ) : (
              <>
                Add
                <PlusIcon className="prod-add-icon" />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
