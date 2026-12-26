"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "./ui";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label?: string;
};

type PageItem = number | "gap-start" | "gap-end";

function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, "gap-end", total];
  }

  if (current >= total - 3) {
    return [1, "gap-start", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [
    1,
    "gap-start",
    current - 1,
    current,
    current + 1,
    "gap-end",
    total,
  ];
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  label = "Pagination",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const goTo = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
  };

  const items = getPageItems(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label={label}>
      <button
        type="button"
        className="pagination-btn pagination-nav"
        onClick={() => goTo(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <ChevronLeftIcon aria-hidden="true" />
        <span className="pagination-nav-label">Prev</span>
      </button>

      <div className="pagination-pages">
        {items.map((item) =>
          typeof item === "number" ? (
            <button
              key={item}
              type="button"
              className={`pagination-btn ${
                item === currentPage ? "is-active" : ""
              }`}
              onClick={() => goTo(item)}
              aria-label={`Page ${item}`}
              aria-current={item === currentPage ? "page" : undefined}
            >
              {item}
            </button>
          ) : (
            <span
              key={item}
              className="pagination-gap"
              aria-hidden="true"
            >
              …
            </span>
          ),
        )}
      </div>

      <button
        type="button"
        className="pagination-btn pagination-nav"
        onClick={() => goTo(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <span className="pagination-nav-label">Next</span>
        <ChevronRightIcon aria-hidden="true" />
      </button>
    </nav>
  );
}
