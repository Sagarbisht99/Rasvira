"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/catalog-data";
import { EnquiryButton } from "./enquiry-button";
import { StarIcon } from "./ui";

type ProductCardProps = {
  product: Product;
  index?: number;
  compact?: boolean;
};

export function ProductCard({ product, index = 0, compact }: ProductCardProps) {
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

        </p>

        <div className="prod-foot">
          <p className="prod-price">
            {product.price ? <strong>{formatPrice(product.price)}</strong> : <span className="prod-price-enquiry">Bulk rate on enquiry</span>}
            {product.mrp ? <s>{formatPrice(product.mrp)}</s> : null}
          </p>
          <EnquiryButton
            productName={product.name}
            label="Enquiry"
            className="prod-add"
          />
        </div>
      </div>
    </article>
  );
}
