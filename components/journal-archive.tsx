"use client";

import Image from "next/image";
import Link from "next/link";
import type { Article, ArticleCategory } from "@/lib/journal-data";
import {
  ArrowUpRight,
  BookmarkIcon,
  ClockIcon,
  CloseIcon,
  PlusIcon,
  SearchIcon,
} from "./ui";

import { useMemo, useState, useSyncExternalStore } from "react";

const SAVED_KEY = "rasvira-journal-saved-v1";
const SAVED_EVENT = "rasvira:journal-saved";
const PAGE_SIZE = 6;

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
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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
    const needle = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (category !== "all" && article.category !== category) return false;
      if (savedOnly && !saved.includes(article.slug)) return false;
      if (!needle) return true;
      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [articles, category, query, savedOnly, saved]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;
  const hasFilters =
    category !== "all" || query.trim().length > 0 || savedOnly;

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
    setSavedOnly(false);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="journal-archive" id="archive">
      <div className="journal-toolbar">
        <div className="chips" role="group" aria-label="Filter stories by category">
          <button
            type="button"
            className={`chip ${category === "all" ? "is-active" : ""}`}
            aria-pressed={category === "all"}
            onClick={() => {
              setCategory("all");
              setVisibleCount(PAGE_SIZE);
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
                  setVisibleCount(PAGE_SIZE);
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
            <span className="sr-only">Search the journal</span>
            <SearchIcon className="search-field-icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setVisibleCount(PAGE_SIZE);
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
                  setVisibleCount(PAGE_SIZE);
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
              setVisibleCount(PAGE_SIZE);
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
          Showing <strong>{visible.length}</strong> of{" "}
          <strong>{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "story" : "stories"}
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
            Reset filters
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
                      Read the story
                      <ArrowUpRight className="arrow-icon" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {remaining > 0 ? (
            <div className="browser-more">
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() =>
                  setVisibleCount((count) => count + PAGE_SIZE)
                }
              >
                Show {Math.min(remaining, PAGE_SIZE)} more
                <PlusIcon className="btn-icon" aria-hidden="true" />
              </button>
              <span>
                {remaining} more {remaining === 1 ? "story" : "stories"} to
                browse
              </span>
            </div>
          ) : null}
        </>
      ) : (
        <div className="browser-empty" role="status">
          <span className="browser-empty-icon" aria-hidden="true">
            {savedOnly ? <BookmarkIcon /> : <SearchIcon />}
          </span>
          <h3>
            {savedOnly
              ? "Nothing saved yet."
              : "No stories match those filters."}
          </h3>
          <p>
            {savedOnly
              ? "Tap the bookmark on any story to keep it here for later — a little like folding the corner of a page."
              : "Try a different word or category, or browse everything the kitchen has written."}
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
