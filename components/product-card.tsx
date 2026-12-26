"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  collectionSlugLabel,
  discountPercent,
  formatPrice,
  type Product,
} from "@/lib/catalog-data";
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
  const discount = discountPercent(product);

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
          sizes="(max-width: 639px) 82vw, (max-width: 1023px) 40vw, 23vw"
          className="object-cover"
        />
        {product.tag ? <span className="prod-tag">{product.tag}</span> : null}
        {discount > 0 ? (
          <span className="prod-discount">{discount}% off</span>
        ) : null}
      </Link>

      <div className="prod-body">
        <p className="prod-meta">
          {collectionSlugLabel(product.collection)}
          <span aria-hidden="true">·</span>
          {product.weight}
        </p>
        <h3 className="prod-title">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="prod-rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
          <StarIcon aria-hidden="true" />
          <strong>{product.rating.toFixed(1)}</strong>
          <span>({product.reviews})</span>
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
            aria-label={`Add ${product.name} to your bag for ${formatPrice(product.price)}`}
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
