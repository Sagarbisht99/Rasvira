"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import type {
  Collection,
  CollectionSlug,
  Product,
} from "@/lib/catalog-data";
import { ProductCard } from "./product-card";
import { Pagination } from "./pagination";
import {
  ArrowUpRight,
  ChevronDownIcon,
  CloseIcon,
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
  collections: Collection[];
  activeCollection: CollectionSlug | "shop-all";
};

export function ProductBrowser({
  products,
  collections,
  activeCollection,
}: ProductBrowserProps) {
  const isShopAll = activeCollection === "shop-all";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [collectionFilter, setCollectionFilter] = useState<
    CollectionSlug | "all"
  >("all");
  const [page, setPage] = useState(1);
  const searchRef = useRef<HTMLInputElement>(null);
  const catalogueRef = useRef<HTMLDivElement>(null);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const handleSortChange = (value: SortKey) => {
    setSort(value);
    setPage(1);
  };
  const handleCollectionFilter = (value: CollectionSlug | "all") => {
    setCollectionFilter(value);
    setPage(1);
  };

  const collectionLabel = useMemo(() => {
    if (collectionFilter === "all") return null;
    return collections.find((c) => c.slug === collectionFilter)?.title ?? null;
  }, [collectionFilter, collections]);

  const baseProducts = useMemo(
    () =>
      isShopAll
        ? products
        : products.filter((product) => product.collection === activeCollection),
    [isShopAll, products, activeCollection],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const result = baseProducts.filter((product) => {
      if (collectionFilter !== "all" && product.collection !== collectionFilter) {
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
        sorted.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        break;
      case "price-desc":
        sorted.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case "rating":
        sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.reviews ?? 0) - (a.reviews ?? 0));
        break;
      case "az":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "en"));
        break;
      default:
        break;
    }
    return sorted;
  }, [baseProducts, query, sort, collectionFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const hasActiveFilters =
    query.trim().length > 0 ||
    sort !== "featured" ||
    (isShopAll && collectionFilter !== "all");

  const resetAll = () => {
    setQuery("");
    setSort("featured");
    setCollectionFilter("all");
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    catalogueRef.current?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div ref={catalogueRef} className="browser" id="catalogue">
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
              <span className="chip-count">{products.length}</span>
            </Link>
            {collections.map((collection) => {
              const isActive = collection.slug === activeCollection;
              const count = products.filter(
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
          {filtered.length === 0 ? (
            <>No products to show</>
          ) : (
            <>
              Showing{" "}
              <strong>
                {startIndex + 1}–{startIndex + visible.length}
              </strong>{" "}
              of <strong>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "product" : "products"}
            </>
          )}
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

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            label="Product pages"
          />
        </>
      ) : (
        <div className="browser-empty" role="status">
          <span className="browser-empty-icon" aria-hidden="true">
            <SearchIcon />
          </span>
          <h3>
            {query.trim()
              ? `Nothing on this shelf matches “${query.trim()}”.`
              : "Nothing on this shelf yet."}
          </h3>
          <p>
            {query.trim()
              ? "Try a shorter word — like “jeera”, “chai” or “chilli” — or browse the full rack."
              : "New packs are being added to this shelf. Browse the full range for everything we grind and blend."}
          </p>
          <div className="browser-empty-actions">
            {hasActiveFilters ? (
              <button type="button" className="btn btn-primary" onClick={resetAll}>
                Clear filters
              </button>
            ) : null}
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
