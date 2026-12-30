"use client";

import Image from "next/image";
import Link from "next/link";
import type { Article, ArticleCategory } from "@/lib/journal-data";
import { Pagination } from "./pagination";
import {
  ArrowUpRight,
  BookmarkIcon,
  ClockIcon,
  CloseIcon,
  SearchIcon,
} from "./ui";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";

const SAVED_KEY = "rasvira-journal-saved-v1";
const SAVED_EVENT = "rasvira:journal-saved";
const PAGE_SIZE = 6;

function normalizeSearchText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function articleSearchText(article: Article) {
  const sectionText = article.sections.flatMap((section) => [
    section.heading ?? "",
    ...section.paragraphs,
    ...(section.list ?? []),
    section.tip ?? "",
  ]);
  const recipe = article.recipe;
  const recipeText = recipe
    ? [
        recipe.title,
        recipe.meta,
        ...recipe.ingredients,
        ...recipe.steps,
        recipe.note ?? "",
      ]
    : [];
  return normalizeSearchText(
    [
      article.title,
      article.excerpt,
      article.category,
      article.lesson ?? "",
      article.tags.join(" "),
      article.contentHtml ?? "",
      ...sectionText,
      ...recipeText,
    ].join(" "),
  );
}

/* A tiny module-level fallback keeps "saved" working when storage is blocked. */
const memorySaved = { raw: "[]" };

function readSavedRaw() {
  try {
    return window.localStorage.getItem(SAVED_KEY) ?? "[]";
  } catch {
    return memorySaved.raw;
  }
}

function saveRawToStorage(serialized: string) {
  memorySaved.raw = serialized;
  try {
    window.localStorage.setItem(SAVED_KEY, serialized);
  } catch {
    /* Storage can be blocked in private modes — memory keeps it for the visit. */
  }
}

function subscribeSaved(callback: () => void) {
  window.addEventListener(SAVED_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SAVED_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

type JournalArchiveProps = {
  articles: Article[];
  categories: ArticleCategory[];
};

export function JournalArchive({ articles, categories }: JournalArchiveProps) {
  const [category, setCategory] = useState<ArticleCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [page, setPage] = useState(1);
  const archiveRef = useRef<HTMLDivElement>(null);

  const savedRaw = useSyncExternalStore(
    subscribeSaved,
    readSavedRaw,
    () => "[]",
  );

  const saved = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(savedRaw);
      return Array.isArray(parsed)
        ? parsed.filter((value): value is string => typeof value === "string")
        : [];
    } catch {
      return [];
    }
  }, [savedRaw]);

  const toggleSaved = (slug: string) => {
    const next = saved.includes(slug)
      ? saved.filter((item) => item !== slug)
      : [...saved, slug];
    saveRawToStorage(JSON.stringify(next));
    window.dispatchEvent(new Event(SAVED_EVENT));
  };

  const filtered = useMemo(() => {
    const terms = normalizeSearchText(query).split(" ").filter(Boolean);
    return articles.filter((article) => {
      if (category !== "all" && article.category !== category) return false;
      if (savedOnly && !saved.includes(article.slug)) return false;
      if (terms.length === 0) return true;
      const haystack = articleSearchText(article);
      return terms.every((term) => haystack.includes(term));
    });
  }, [articles, category, query, savedOnly, saved]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const hasFilters =
    category !== "all" || query.trim().length > 0 || savedOnly;

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
    setSavedOnly(false);
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    archiveRef.current?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div ref={archiveRef} className="journal-archive" id="archive">
      <div className="journal-toolbar">
        <div className="chips" role="group" aria-label="Filter stories by category">
          <button
            type="button"
            className={`chip ${category === "all" ? "is-active" : ""}`}
            aria-pressed={category === "all"}
            onClick={() => {
              setCategory("all");
              setPage(1);
            }}
          >
            All stories
            <span className="chip-count">{articles.length}</span>
          </button>
          {categories.map((item) => {
            const count = articles.filter(
              (article) => article.category === item,
            ).length;
            const isActive = category === item;
            return (
              <button
                key={item}
                type="button"
                className={`chip ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => {
                  setCategory(item);
                  setPage(1);
                }}
              >
                {item}
                <span className="chip-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="journal-tools">
          <label className="search-field journal-search">
            <span className="sr-only">Search the blog</span>
            <SearchIcon className="search-field-icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search stories, recipes, spices…"
              autoComplete="off"
            />
            {query ? (
              <button
                type="button"
                className="search-clear"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            ) : null}
          </label>

          <button
            type="button"
            className={`saved-toggle ${savedOnly ? "is-active" : ""}`}
            aria-pressed={savedOnly}
            onClick={() => {
              setSavedOnly((value) => !value);
              setPage(1);
            }}
          >
            <BookmarkIcon aria-hidden="true" />
            Saved
            <span className="saved-count">{saved.length}</span>
          </button>
        </div>
      </div>

      <div className="browser-meta" aria-live="polite">
        <p>
          {filtered.length === 0 ? (
            <>No stories to show</>
          ) : (
            <>
              Showing{" "}
              <strong>
                {startIndex + 1}–{startIndex + visible.length}
              </strong>{" "}
              of <strong>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "story" : "stories"}
            </>
          )}
          {category !== "all" ? (
            <>
              {" "}
              in <strong>{category}</strong>
            </>
          ) : null}
          {savedOnly ? <> from your saved list</> : null}
        </p>
        {hasFilters ? (
          <button type="button" className="browser-reset" onClick={resetFilters}>
            Clear filters
            <CloseIcon aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {visible.length > 0 ? (
        <>
          <div className="journal-grid">
            {visible.map((article) => {
              const isSaved = saved.includes(article.slug);
              return (
                <article key={article.slug} className="journal-card">
                  <div className="journal-media-wrap">
                    <Link
                      href={`/journal/${article.slug}`}
                      className="journal-media"
                      aria-label={`Read ${article.title}`}
                    >
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 30vw"
                        className="object-cover"
                      />
                      <span className="journal-chip">{article.category}</span>
                    </Link>
                    <button
                      type="button"
                      className={`journal-save ${isSaved ? "is-saved" : ""}`}
                      aria-pressed={isSaved}
                      aria-label={
                        isSaved
                          ? `Remove ${article.title} from saved stories`
                          : `Save ${article.title} to read later`
                      }
                      title={isSaved ? "Saved — click to remove" : "Save for later"}
                      onClick={() => toggleSaved(article.slug)}
                    >
                      <BookmarkIcon aria-hidden="true" />
                    </button>
                  </div>

                  <div className="journal-body">
                    <p className="journal-meta">
                      {article.lesson ? (
                        <span className="journal-lesson">{article.lesson}</span>
                      ) : null}
                      <span>{article.dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="journal-read">
                        <ClockIcon aria-hidden="true" />
                        {article.readTime} min read
                      </span>
                    </p>
                    <h3>
                      <Link href={`/journal/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="journal-excerpt">{article.excerpt}</p>
                    <Link
                      href={`/journal/${article.slug}`}
                      className="section-link journal-link"
                    >
                      Read more
                      <ArrowUpRight className="arrow-icon" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            label="Journal pages"
          />
        </>
      ) : (
        <div className="browser-empty" role="status">
          <span className="browser-empty-icon" aria-hidden="true">
            {savedOnly ? <BookmarkIcon /> : <SearchIcon />}
          </span>
          <h3>
            {savedOnly
              ? "Nothing saved yet."
              : "No stories match these filters."}
          </h3>
          <p>
            {savedOnly
              ? "Tap the bookmark on any story to save it here for later. It works like folding the corner of a page."
              : "Try another word or category, or read all our stories."}
          </p>
          <div className="browser-empty-actions">
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              {savedOnly ? "Browse all stories" : "Clear filters"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
