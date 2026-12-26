"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  collections,
  products as catalogueProducts,
  type CollectionSlug,
  type Product,
} from "@/lib/catalog-data";
import { ProductCard } from "./product-card";
import {
  ArrowUpRight,
  ChevronDownIcon,
  CloseIcon,
  PlusIcon,
  SearchIcon,
} from "./ui";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating" | "az";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "az", label: "Name: A to Z" },
];

const PAGE_SIZE = 12;

type ProductBrowserProps = {
  products: Product[];
  activeCollection: CollectionSlug | "shop-all";
};

export function ProductBrowser({
  products,
  activeCollection,
}: ProductBrowserProps) {
  const isShopAll = activeCollection === "shop-all";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [collectionFilter, setCollectionFilter] = useState<
    CollectionSlug | "all"
  >("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const searchRef = useRef<HTMLInputElement>(null);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  };
  const handleSortChange = (value: SortKey) => {
    setSort(value);
    setVisibleCount(PAGE_SIZE);
  };
  const handleCollectionFilter = (value: CollectionSlug | "all") => {
    setCollectionFilter(value);
    setVisibleCount(PAGE_SIZE);
  };

  const collectionLabel = useMemo(() => {
    if (collectionFilter === "all") return null;
    return collections.find((c) => c.slug === collectionFilter)?.title ?? null;
  }, [collectionFilter]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const result = products.filter((product) => {
      if (isShopAll && collectionFilter !== "all" && product.collection !== collectionFilter) {
        return false;
      }
      if (!needle) return true;
      const haystack = [
        product.name,
        product.short,
        product.meta ?? "",
        product.tag ?? "",
        product.notes.join(" "),
        product.meta ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });

    const sorted = [...result];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case "az":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "en"));
        break;
      default:
        break;
    }
    return sorted;
  }, [products, query, sort, collectionFilter, isShopAll]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;
  const hasActiveFilters =
    query.trim().length > 0 ||
    sort !== "featured" ||
    (isShopAll && collectionFilter !== "all");

  const resetAll = () => {
    setQuery("");
    setSort("featured");
    setCollectionFilter("all");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="browser" id="catalogue">
      <div className="browser-bar">
        {isShopAll ? (
          <div className="chips" role="group" aria-label="Filter by shelf">
            <button
              type="button"
              className={`chip ${collectionFilter === "all" ? "is-active" : ""}`}
              aria-pressed={collectionFilter === "all"}
              onClick={() => handleCollectionFilter("all")}
            >
              Everything
              <span className="chip-count">{products.length}</span>
            </button>
            {collections.map((collection) => {
              const count = products.filter(
                (product) => product.collection === collection.slug,
              ).length;
              const isActive = collectionFilter === collection.slug;
              return (
                <button
                  key={collection.slug}
                  type="button"
                  className={`chip ${isActive ? "is-active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => handleCollectionFilter(collection.slug)}
                >
                  {collection.shortTitle}
                  <span className="chip-count">{count}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="chips" role="group" aria-label="Browse other shelves">
            <Link href="/collections/shop-all" className="chip">
              Everything
              <span className="chip-count">{catalogueProducts.length}</span>
            </Link>
            {collections.map((collection) => {
              const isActive = collection.slug === activeCollection;
              const count = catalogueProducts.filter(
                (product) => product.collection === collection.slug,
              ).length;
              return (
                <Link
                  key={collection.slug}
                  href={`/collections/${collection.slug}`}
                  className={`chip ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {collection.shortTitle}
                  <span className="chip-count">{count}</span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="browser-tools">
          <label className="search-field">
            <span className="sr-only">Search products</span>
            <SearchIcon className="search-field-icon" aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Search masalas, blends, whole spices…"
              autoComplete="off"
            />
            {query ? (
              <button
                type="button"
                className="search-clear"
                onClick={() => {
                  handleQueryChange("");
                  searchRef.current?.focus();
                }}
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            ) : null}
          </label>

          <label className="sort-field">
            <span className="sr-only">Sort products</span>
            <select
              value={sort}
              onChange={(event) =>
                handleSortChange(event.target.value as SortKey)
              }
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="sort-field-icon" aria-hidden="true" />
          </label>
        </div>
      </div>

      <div className="browser-meta" aria-live="polite">
        <p>
          Showing <strong>{visible.length}</strong> of{" "}
          <strong>{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "product" : "products"}
          {isShopAll && collectionLabel ? (
            <>
              {" "}
              in <strong>{collectionLabel}</strong>
            </>
          ) : null}
          {query.trim() ? (
            <>
              {" "}
              for &ldquo;<strong>{query.trim()}</strong>&rdquo;
            </>
          ) : null}
        </p>
        {hasActiveFilters ? (
          <button type="button" className="browser-reset" onClick={resetAll}>
            Reset filters
            <CloseIcon aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {visible.length > 0 ? (
        <>
          <div className="prod-grid prod-grid-4">
            {visible.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index % 8} />
            ))}
          </div>

          {remaining > 0 ? (
            <div className="browser-more">
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              >
                Show {Math.min(remaining, PAGE_SIZE)} more
                <PlusIcon className="btn-icon" aria-hidden="true" />
              </button>
              <span>
                {remaining} more {remaining === 1 ? "product" : "products"} on
                this shelf
              </span>
            </div>
          ) : null}
        </>
      ) : (
        <div className="browser-empty" role="status">
          <span className="browser-empty-icon" aria-hidden="true">
            <SearchIcon />
          </span>
          <h3>Nothing on this shelf matches &ldquo;{query.trim()}&rdquo;.</h3>
          <p>
            Try a shorter word — like &ldquo;jeera&rdquo;, &ldquo;chai&rdquo; or
            &ldquo;chilli&rdquo; — or browse the full rack.
          </p>
          <div className="browser-empty-actions">
            <button type="button" className="btn btn-primary" onClick={resetAll}>
              Clear filters
            </button>
            {!isShopAll ? (
              <Link href="/collections/shop-all" className="btn btn-outline">
                See full range
                <ArrowUpRight className="btn-icon arrow-icon" />
              </Link>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
