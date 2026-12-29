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
  { value: "rating", label: "Best rated" },
  { value: "az", label: "Name: A to Z" },
];

const PAGE_SIZE = 12;

type PriceRange = "all" | "under-100" | "100-199" | "200-299" | "300-plus";

const PRICE_RANGES: { value: PriceRange; label: string }[] = [
  { value: "all", label: "All prices" },
  { value: "under-100", label: "Under ₹100" },
  { value: "100-199", label: "₹100 – ₹199" },
  { value: "200-299", label: "₹200 – ₹299" },
  { value: "300-plus", label: "₹300+" },
];

function inPriceRange(price: number | undefined, range: PriceRange) {
  if (range === "all") return true;
  if (price === undefined) return false;
  switch (range) {
    case "under-100":
      return price < 100;
    case "100-199":
      return price >= 100 && price < 200;
    case "200-299":
      return price >= 200 && price < 300;
    case "300-plus":
      return price >= 300;
    default:
      return true;
  }
}

function productHaystack(product: Product) {
  return [
    product.name,
    product.short,
    product.meta ?? "",
    product.tag ?? "",
    product.notes.join(" "),
    product.meta ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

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
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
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
  const handlePriceRange = (value: PriceRange) => {
    setPriceRange(value);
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

  const priceCounts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const counts: Record<PriceRange, number> = {
      all: 0,
      "under-100": 0,
      "100-199": 0,
      "200-299": 0,
      "300-plus": 0,
    };
    baseProducts.forEach((product) => {
      if (
        collectionFilter !== "all" &&
        product.collection !== collectionFilter
      ) {
        return;
      }
      if (needle && !productHaystack(product).includes(needle)) return;
      PRICE_RANGES.forEach((range) => {
        if (inPriceRange(product.price, range.value)) {
          counts[range.value] += 1;
        }
      });
    });
    return counts;
  }, [baseProducts, collectionFilter, query]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const result = baseProducts.filter((product) => {
      if (collectionFilter !== "all" && product.collection !== collectionFilter) {
        return false;
      }
      if (!inPriceRange(product.price, priceRange)) {
        return false;
      }
      if (!needle) return true;
      return productHaystack(product).includes(needle);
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
  }, [baseProducts, query, sort, collectionFilter, priceRange]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const hasActiveFilters =
    query.trim().length > 0 ||
    sort !== "featured" ||
    priceRange !== "all" ||
    (isShopAll && collectionFilter !== "all");

  const resetAll = () => {
    setQuery("");
    setSort("featured");
    setCollectionFilter("all");
    setPriceRange("all");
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
        <div className="browser-tools">
          <label className="search-field">
            <span className="sr-only">Search products</span>
            <SearchIcon className="search-field-icon" aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Search masalas, mixes, whole spices…"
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

      <div className="browser-layout">
        <aside className="browser-sidebar" aria-label="Filter products">
          <div className="filter-card">
            <p className="filter-card-title">
              {isShopAll ? "Categories" : "Browse categories"}
            </p>
            {isShopAll ? (
              <div
                className="filter-list"
                role="group"
                aria-label="Filter by category"
              >
                <button
                  type="button"
                  className={`filter-option ${
                    collectionFilter === "all" ? "is-active" : ""
                  }`}
                  aria-pressed={collectionFilter === "all"}
                  onClick={() => handleCollectionFilter("all")}
                >
                  <span>Everything</span>
                  <span className="filter-count">{products.length}</span>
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
                      className={`filter-option ${isActive ? "is-active" : ""}`}
                      aria-pressed={isActive}
                      onClick={() => handleCollectionFilter(collection.slug)}
                    >
                      <span>{collection.title}</span>
                      <span className="filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div
                className="filter-list"
                role="group"
                aria-label="Browse other categories"
              >
                <Link href="/collections/shop-all" className="filter-option">
                  <span>Everything</span>
                  <span className="filter-count">{products.length}</span>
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
                      className={`filter-option ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span>{collection.title}</span>
                      <span className="filter-count">{count}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="filter-card">
            <p className="filter-card-title">Price</p>
            <div
              className="filter-list"
              role="group"
              aria-label="Filter by price"
            >
              {PRICE_RANGES.map((range) => {
                const isActive = priceRange === range.value;
                return (
                  <button
                    key={range.value}
                    type="button"
                    className={`filter-option ${isActive ? "is-active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => handlePriceRange(range.value)}
                  >
                    <span>{range.label}</span>
                    <span className="filter-count">
                      {priceCounts[range.value]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="browser-main">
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
            Clear filters
            <CloseIcon aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {visible.length > 0 ? (
        <>
          <div className="prod-grid prod-grid-3">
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
              ? `Nothing here matches “${query.trim()}”.`
              : "Nothing here yet."}
          </h3>
          <p>
            {query.trim()
              ? "Try a shorter word — like “jeera”, “chai” or “chilli” — or see all products."
              : "New packs are being added here. See all products for everything we grind and mix."}
          </p>
          <div className="browser-empty-actions">
            {hasActiveFilters ? (
              <button type="button" className="btn btn-primary" onClick={resetAll}>
                Clear filters
              </button>
            ) : null}
            {!isShopAll ? (
              <Link href="/collections/shop-all" className="btn btn-outline">
                See all products
                <ArrowUpRight className="btn-icon arrow-icon" />
              </Link>
            ) : null}
          </div>
        </div>
      )}
        </div>
      </div>
    </div>
  );
}
