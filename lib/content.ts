import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { CACHE_TAGS } from "./cache-tags";
import { ARTICLE_CATEGORIES } from "./journal-categories";
import {
  collections as seedCollections,
  products as seedProducts,
  type Collection,
  type Product,
} from "./catalog-data";
import {
  articles as seedArticles,
  type Article,
} from "./journal-data";
import { REVIEWS, SITE, type Review, type SiteIdentity } from "./site-data";
import {
  ensureDatabaseReady,
  getArticlesCollection,
  getCategoriesCollection,
  getDb,
  getProductsCollection,
  getSettingsCollection,
  getTestimonialsCollection,
  type ArticleRecord,
  type CategoryRecord,
  type ProductRecord,
  type SettingsRecord,
  type TestimonialRecord,
} from "./db";

/* ------------------------------- Mappers -------------------------------- */

function toCollection(record: CategoryRecord): Collection {
  const {
    id: _id,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...collection
  } = record;
  void _id;
  void _createdAt;
  void _updatedAt;
  return collection;
}

function toProduct(record: ProductRecord): Product {
  const { createdAt: _createdAt, updatedAt: _updatedAt, ...product } = record;
  void _createdAt;
  void _updatedAt;
  return product;
}

function toArticle(record: ArticleRecord): Article {
  const {
    id: _id,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
    ...article
  } = record;
  void _id;
  void _createdAt;
  void _updatedAt;
  return article;
}

function sortCollections(items: Collection[]): Collection[] {
  return [...items].sort((a, b) => a.index.localeCompare(b.index, "en"));
}

function sortProducts(items: Product[], categories: Collection[]): Product[] {
  const order = new Map(categories.map((category, index) => [category.slug, index]));
  return [...items].sort((a, b) => {
    const aIndex = order.get(a.collection) ?? Number.MAX_SAFE_INTEGER;
    const bIndex = order.get(b.collection) ?? Number.MAX_SAFE_INTEGER;
    if (aIndex !== bIndex) return aIndex - bIndex;
    return a.name.localeCompare(b.name, "en");
  });
}

function sortArticles(items: Article[]): Article[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

function toReview(record: TestimonialRecord): Review {
  const {
    id,
    quote,
    name,
    meta,
    image,
    imageAlt,
    order,
    createdAt: _createdAt,
    updatedAt: _updatedAt,
  } = record;
  void _createdAt;
  void _updatedAt;
  return { id, quote, name, meta, image, imageAlt, order };
}

function sortReviews(items: Review[]): Review[] {
  return [...items].sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999) || a.name.localeCompare(b.name),
  );
}

/* --------------------------- Cached data getters ------------------------- */

export async function getSiteIdentity(): Promise<SiteIdentity> {
  "use cache";
  cacheTag(CACHE_TAGS.site);
  cacheLife("days");

  try {
    const db = await getDb();
    await ensureDatabaseReady(db);
    const settings = await getSettingsCollection(db);
    const doc = await settings.findOne({ _id: "identity" });
    if (!doc) return SITE;
    const {
      _id: _ignoredId,
      updatedAt: _updatedAt,
      ...stored
    } = doc as SettingsRecord & { _id: string };
    void _ignoredId;
    void _updatedAt;
    return {
      ...SITE,
      ...stored,
      phoneDisplaySecondary:
        stored.phoneDisplaySecondary || SITE.phoneDisplaySecondary,
      phoneHrefSecondary:
        stored.phoneHrefSecondary || SITE.phoneHrefSecondary,
    };
  } catch {
    return SITE;
  }
}

function filterUsedCollections(
  collections: Collection[],
  usedSlugs: Set<string>,
): Collection[] {
  return sortCollections(
    collections.filter((collection) => usedSlugs.has(collection.slug)),
  );
}

export async function getCollections(): Promise<Collection[]> {
  "use cache";
  cacheTag(CACHE_TAGS.collections);
  cacheTag(CACHE_TAGS.products);
  cacheLife("days");

  try {
    const db = await getDb();
    await ensureDatabaseReady(db);
    const categories = await getCategoriesCollection(db);
    const products = await getProductsCollection(db);
    const [records, productRecords] = await Promise.all([
      categories.find({}, { projection: { _id: 0 } }).toArray(),
      products.find({}, { projection: { collection: 1 } }).toArray(),
    ]);
    const usedSlugs = new Set(
      productRecords.map((record) => String(record.collection)),
    );
    return filterUsedCollections(
      records.map((record) => toCollection(record as unknown as CategoryRecord)),
      usedSlugs,
    );
  } catch {
    const usedSlugs = new Set(seedProducts.map((product) => product.collection));
    return filterUsedCollections(seedCollections, usedSlugs);
  }
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(CACHE_TAGS.products);
  cacheLife("days");

  try {
    const db = await getDb();
    await ensureDatabaseReady(db);
    const products = await getProductsCollection(db);
    const records = await products
      .find({}, { projection: { _id: 0 } })
      .toArray();
    const items = records.map((record) =>
      toProduct(record as unknown as ProductRecord),
    );
    const categories = await getCategoriesCollection(db);
    const categoryRecords = await categories
      .find({}, { projection: { _id: 0 } })
      .toArray();
    return sortProducts(
      items,
      sortCollections(
        categoryRecords.map((record) =>
          toCollection(record as unknown as CategoryRecord),
        ),
      ),
    );
  } catch {
    return sortProducts(seedProducts, seedCollections);
  }
}

export async function getTestimonials(): Promise<Review[]> {
  "use cache";
  cacheTag(CACHE_TAGS.testimonials);
  cacheLife("days");

  try {
    const db = await getDb();
    await ensureDatabaseReady(db);
    const testimonials = await getTestimonialsCollection(db);
    const records = await testimonials
      .find({}, { projection: { _id: 0 } })
      .toArray();
    const reviews = sortReviews(
      records.map((record) => toReview(record as unknown as TestimonialRecord)),
    );
    return reviews.length ? reviews : sortReviews(REVIEWS);
  } catch {
    return sortReviews(REVIEWS);
  }
}

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheTag(CACHE_TAGS.blogs);
  cacheLife("days");

  try {
    const db = await getDb();
    await ensureDatabaseReady(db);
    const articles = await getArticlesCollection(db);
    const records = await articles
      .find({}, { projection: { _id: 0 } })
      .sort({ date: -1 })
      .toArray();
    return sortArticles(
      records.map((record) => toArticle(record as unknown as ArticleRecord)),
    );
  } catch {
    return sortArticles(seedArticles);
  }
}

/* --------------------------- Derived collections ------------------------- */

export function findCollection(
  collections: Collection[],
  slug: string,
): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function findProduct(products: Product[], slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function findProductById(
  products: Product[],
  id: string,
): Product | undefined {
  return products.find((product) => product.id === id);
}

export function productsInCollection(
  products: Product[],
  collectionSlug: string,
): Product[] {
  return products.filter((product) => product.collection === collectionSlug);
}

export function pickBestsellers(products: Product[], limit = 8): Product[] {
  const featured = products.filter((product) => product.bestseller);
  if (featured.length >= limit) return featured.slice(0, limit);
  const rest = products.filter((product) => !product.bestseller);
  return [...featured, ...rest].slice(0, limit);
}

export function pickDealProduct(products: Product[]): Product | undefined {
  return products.find((product) => product.deal) ?? products[0];
}

export function pickRelatedProducts(
  products: Product[],
  product: Product,
  limit = 4,
): Product[] {
  const sameCollection = products.filter(
    (item) => item.collection === product.collection && item.id !== product.id,
  );
  const rest = products.filter(
    (item) => item.collection !== product.collection && item.id !== product.id,
  );
  return [...sameCollection, ...rest].slice(0, limit);
}

export function pickFeaturedArticles(articles: Article[], limit = 3): Article[] {
  const withLessons = articles.filter((article) => article.lesson);
  return [...withLessons, ...articles.filter((article) => !article.lesson)].slice(
    0,
    limit,
  );
}

export function pickRelatedArticles(
  articles: Article[],
  slug: string,
  limit = 3,
): Article[] {
  const current = articles.find((article) => article.slug === slug);
  if (!current) return articles.slice(0, limit);
  const sameCategory = articles.filter(
    (article) => article.slug !== slug && article.category === current.category,
  );
  const others = articles.filter(
    (article) => article.slug !== slug && article.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function articleCategories(articles: Article[]): string[] {
  const present = new Set(articles.map((article) => article.category));
  const ordered = ARTICLE_CATEGORIES.filter((category) => present.has(category));
  const extras = Array.from(present).filter(
    (category) => !ARTICLE_CATEGORIES.includes(category),
  );
  return [...ordered, ...extras];
}
