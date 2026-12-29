import "server-only";

import { randomUUID } from "node:crypto";
import { revalidateTag } from "next/cache";
import type { Db } from "mongodb";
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
  type ArticleRecipe,
  type ArticleSection,
} from "./journal-data";
import { REVIEWS, SITE, type SiteIdentity } from "./site-data";
import {
  getEmailError,
  getIndianMobileError,
  normalizeIndianMobile,
} from "./validation";
import {
  ensureDatabaseReady,
  getArticlesCollection,
  getCategoriesCollection,
  getDb,
  getEnquiriesCollection,
  getOrdersCollection,
  getProductsCollection,
  getSettingsCollection,
  getTestimonialsCollection,
  isMongoConfigured,
  type ArticleRecord,
  type CategoryRecord,
  type EnquiryRecord,
  type EnquiryStatus,
  type OrderRecord,
  type OrderStatus,
  type ProductRecord,
  type SettingsRecord,
  type TestimonialRecord,
} from "./db";

/* --------------------------------- Errors -------------------------------- */

export class AdminDataError extends Error {
  status: number;
  fieldErrors?: Record<string, string>;
  constructor(
    message: string,
    status = 400,
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "AdminDataError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

function fail(fieldErrors: Record<string, string>): never {
  throw new AdminDataError(
    "Please fix the highlighted fields and try again.",
    422,
    fieldErrors,
  );
}

export function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    (error as { code?: unknown }).code === 11000
  );
}

/* ------------------------------ Shared helpers --------------------------- */

export type AdminSource = "database" | "fallback";

type WithSource<T> = T & { source: AdminSource; warning?: string };

type EnrichedRead<T> = {
  data: T;
  source: AdminSource;
  warning?: string;
};

const FALLBACK_WARNING =
  "MongoDB is not configured. Showing starter data in read-only mode — add MONGODB_URI to save changes.";

function revalidate(...tags: string[]): void {
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }
}

async function connect(): Promise<Db> {
  if (!isMongoConfigured()) {
    throw new AdminDataError(
      "MongoDB is not configured. Add MONGODB_URI to your environment to save changes.",
      503,
    );
  }
  try {
    const db = await getDb();
    await ensureDatabaseReady(db);
    return db;
  } catch (error) {
    console.error("[admin-data] MongoDB connection failed:", error);
    throw new AdminDataError(
      "Could not connect to MongoDB. Check MONGODB_URI and try again.",
      503,
    );
  }
}

async function readOrFallback<T>(
  loader: (db: Db) => Promise<T>,
  fallback: () => T,
): Promise<EnrichedRead<T>> {
  if (!isMongoConfigured()) {
    return { data: fallback(), source: "fallback", warning: FALLBACK_WARNING };
  }
  try {
    const db = await getDb();
    await ensureDatabaseReady(db);
    const data = await loader(db);
    return { data, source: "database" };
  } catch (error) {
    console.error("[admin-data] Read failed, using fallback:", error);
    return {
      data: fallback(),
      source: "fallback",
      warning:
        "MongoDB is unreachable. Showing starter data in read-only mode — changes cannot be saved until the database is back.",
    };
  }
}

function asRecord(raw: unknown): Record<string, unknown> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    throw new AdminDataError("Invalid request body.", 400);
  }
  return raw as Record<string, unknown>;
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function readNumber(value: unknown): number | undefined {
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

function stripHtmlTags(value: string): string {
  return value.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

function readBoolean(value: unknown): boolean {
  return value === true || value === "true" || value === 1 || value === "1";
}

function readStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return Array.from(
      new Set(value.map((item) => readText(item)).filter((item) => item.length > 0)),
    );
  }
  if (typeof value === "string") {
    return Array.from(
      new Set(
        value
          .split(/\r?\n/)
          .map((item) => item.trim())
          .filter((item) => item.length > 0),
      ),
    );
  }
  return [];
}

function readParagraphList(value: unknown): string[] {
  if (Array.isArray(value)) return readStringList(value);
  if (typeof value === "string") {
    return value
      .split(/\r?\n\s*\r?\n/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }
  return [];
}

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function normalizeSlug(
  rawSlug: unknown,
  fallbackSource: string,
  fieldErrors: Record<string, string>,
  field = "slug",
): string {
  const raw = readText(rawSlug);
  const slug = slugify(raw || fallbackSource);
  if (!slug) {
    fieldErrors[field] = "Enter a slug using letters, numbers and hyphens.";
  } else if (slug.length < 2) {
    fieldErrors[field] = "The slug needs at least two characters.";
  }
  return slug;
}

function isUsableImageSrc(src: string): boolean {
  if (!src || src.length > 1200) return false;
  if (src.startsWith("/")) return !src.startsWith("//");
  try {
    const url = new URL(src);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isHexColor(value: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value);
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parseIsoDate(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

function formatDateLabel(date: string): string {
  const parsed = parseIsoDate(date);
  if (!parsed) return date;
  return `${parsed.day} ${MONTHS[parsed.month - 1]} ${parsed.year}`;
}

/* ------------------------------- Categories ------------------------------ */

function seedCategoryRecords(): CategoryRecord[] {
  return seedCollections.map((collection) => ({
    ...collection,
    id: collection.slug,
  }));
}

function sortCategoryRecords(items: CategoryRecord[]): CategoryRecord[] {
  return [...items].sort((a, b) => a.index.localeCompare(b.index, "en"));
}

export async function listAdminCategories(): Promise<
  WithSource<{ categories: CategoryRecord[] }>
> {
  const result = await readOrFallback(
    async (db) => {
      const categories = await getCategoriesCollection(db);
      const docs = await categories
        .find({}, { projection: { _id: 0 } })
        .toArray();
      return sortCategoryRecords(docs as unknown as CategoryRecord[]);
    },
    () => sortCategoryRecords(seedCategoryRecords()),
  );
  return {
    categories: result.data,
    source: result.source,
    warning: result.warning,
  };
}

export async function getAdminCategory(
  id: string,
): Promise<WithSource<{ category: CategoryRecord }>> {
  const result = await readOrFallback(
    async (db) => {
      const categories = await getCategoriesCollection(db);
      const doc = await categories.findOne(
        { id },
        { projection: { _id: 0 } },
      );
      return (doc as unknown as CategoryRecord | null) ?? null;
    },
    () => seedCategoryRecords().find((item) => item.id === id) ?? null,
  );
  if (!result.data) {
    throw new AdminDataError("That shelf could not be found.", 404);
  }
  return {
    category: result.data,
    source: result.source,
    warning: result.warning,
  };
}

function parseCategoryInput(raw: unknown): Collection {
  const body = asRecord(raw);
  const fieldErrors: Record<string, string> = {};

  const title = readText(body.title);
  if (title.length < 2) fieldErrors.title = "Enter a shelf title (at least 2 characters).";
  if (title.length > 80) fieldErrors.title = "Keep the title under 80 characters.";

  const slug = normalizeSlug(body.slug, title, fieldErrors);

  const rawIndex = readText(body.index);
  if (rawIndex && !/^[0-9]{1,3}$/.test(rawIndex)) {
    fieldErrors.index = "Use a number like 08 for the shelf order.";
  }

  const shortTitle = readText(body.shortTitle) || title.slice(0, 20);
  if (shortTitle.length > 40) fieldErrors.shortTitle = "Keep the short title under 40 characters.";

  const tagline = readText(body.tagline);
  if (tagline.length < 3) fieldErrors.tagline = "Add a short tagline for the shelf.";
  if (tagline.length > 140) fieldErrors.tagline = "Keep the tagline under 140 characters.";

  const rawDescriptionHtml = readText(body.descriptionHtml);
  const descriptionHtml = rawDescriptionHtml || undefined;
  const description = readText(body.description) || stripHtmlTags(rawDescriptionHtml);
  if (description.length < 20) {
    fieldErrors.description = "Write at least 20 characters describing the shelf.";
  }
  if (description.length > 2000) fieldErrors.description = "Keep the description under 2,000 characters.";

  const image = readText(body.image);
  if (!isUsableImageSrc(image)) {
    fieldErrors.image = "Add an image — upload one or paste a /path or https:// URL.";
  }

  const imageAlt = readText(body.imageAlt) || title;
  const tone = readText(body.tone) || "#E6EDD9";
  if (!isHexColor(tone)) fieldErrors.tone = "Use a hex colour like #E6EDD9.";

  if (Object.keys(fieldErrors).length > 0) fail(fieldErrors);

  return {
    slug,
    index: rawIndex,
    title,
    shortTitle,
    tagline,
    description,
    ...(descriptionHtml ? { descriptionHtml } : {}),
    image,
    imageAlt,
    tone,
  };
}

async function nextCategoryIndex(categories: Awaited<ReturnType<typeof getCategoriesCollection>>): Promise<string> {
  const docs = await categories
    .find({}, { projection: { index: 1 } })
    .toArray();
  const highest = docs.reduce((max, doc) => {
    const value = Number.parseInt(String((doc as { index?: unknown }).index ?? ""), 10);
    return Number.isFinite(value) && value > max ? value : max;
  }, 0);
  return String(highest + 1).padStart(2, "0");
}

export async function createCategory(raw: unknown): Promise<CategoryRecord> {
  const db = await connect();
  const categories = await getCategoriesCollection(db);
  const input = parseCategoryInput(raw);

  const duplicate = await categories.findOne({ slug: input.slug });
  if (duplicate) {
    throw new AdminDataError("A shelf with this slug already exists.", 409, {
      slug: "This slug is already in use by another shelf.",
    });
  }

  const now = new Date();
  const record: CategoryRecord = {
    ...input,
    index: input.index || (await nextCategoryIndex(categories)),
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  try {
    await categories.insertOne(record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A shelf with this slug already exists.", 409, {
        slug: "This slug is already in use by another shelf.",
      });
    }
    throw error;
  }

  revalidate(CACHE_TAGS.collections);
  return record;
}

export async function updateCategory(id: string, raw: unknown): Promise<CategoryRecord> {
  const db = await connect();
  const categories = await getCategoriesCollection(db);
  const existing = await categories.findOne({ id });
  if (!existing) {
    throw new AdminDataError("That shelf could not be found.", 404);
  }

  const input = parseCategoryInput(raw);

  if (input.slug !== existing.slug) {
    const duplicate = await categories.findOne({ id: { $ne: id }, slug: input.slug });
    if (duplicate) {
      throw new AdminDataError("A shelf with this slug already exists.", 409, {
        slug: "This slug is already in use by another shelf.",
      });
    }
  }

  const now = new Date();
  const record: CategoryRecord = {
    ...input,
    index: input.index || existing.index,
    id: existing.id,
    createdAt: existing.createdAt ?? now,
    updatedAt: now,
  };

  try {
    await categories.replaceOne({ id }, record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A shelf with this slug already exists.", 409, {
        slug: "This slug is already in use by another shelf.",
      });
    }
    throw error;
  }

  let renamedProducts = 0;
  if (input.slug !== existing.slug) {
    const products = await getProductsCollection(db);
    const cascade = await products.updateMany(
      { collection: existing.slug },
      { $set: { collection: input.slug, updatedAt: now } },
    );
    renamedProducts = cascade.modifiedCount;
  }

  revalidate(CACHE_TAGS.collections, CACHE_TAGS.products);
  void renamedProducts;
  return record;
}

export async function deleteCategory(id: string): Promise<{ id: string; slug: string }> {
  const db = await connect();
  const categories = await getCategoriesCollection(db);
  const existing = await categories.findOne({ id });
  if (!existing) {
    throw new AdminDataError("That shelf could not be found.", 404);
  }

  const products = await getProductsCollection(db);
  const productCount = await products.countDocuments({ collection: existing.slug });
  if (productCount > 0) {
    throw new AdminDataError(
      `This shelf still holds ${productCount} product${productCount === 1 ? "" : "s"}. Move or delete them before removing the shelf.`,
      409,
    );
  }

  await categories.deleteOne({ id });
  revalidate(CACHE_TAGS.collections);
  return { id, slug: existing.slug };
}

/* -------------------------------- Products ------------------------------- */

function seedProductRecords(): ProductRecord[] {
  return seedProducts.map((product) => ({ ...product }));
}

function sortProductRecords(items: ProductRecord[]): ProductRecord[] {
  return [...items].sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export async function listAdminProducts(): Promise<
  WithSource<{ products: ProductRecord[] }>
> {
  const result = await readOrFallback(
    async (db) => {
      const products = await getProductsCollection(db);
      const docs = await products
        .find({}, { projection: { _id: 0 } })
        .toArray();
      return sortProductRecords(docs as unknown as ProductRecord[]);
    },
    () => sortProductRecords(seedProductRecords()),
  );
  return {
    products: result.data,
    source: result.source,
    warning: result.warning,
  };
}

export async function getAdminProduct(
  id: string,
): Promise<WithSource<{ product: ProductRecord }>> {
  const result = await readOrFallback(
    async (db) => {
      const products = await getProductsCollection(db);
      const doc = await products.findOne({ id }, { projection: { _id: 0 } });
      return (doc as unknown as ProductRecord | null) ?? null;
    },
    () => seedProductRecords().find((item) => item.id === id) ?? null,
  );
  if (!result.data) {
    throw new AdminDataError("That product could not be found.", 404);
  }
  return {
    product: result.data,
    source: result.source,
    warning: result.warning,
  };
}

export type ProductInput = Omit<Product, "id">;

function parseProductInput(raw: unknown): ProductInput {
  const body = asRecord(raw);
  const fieldErrors: Record<string, string> = {};

  const name = readText(body.name);
  if (name.length < 2) fieldErrors.name = "Enter a product name.";
  if (name.length > 120) fieldErrors.name = "Keep the name under 120 characters.";

  const slug = normalizeSlug(body.slug, name, fieldErrors);

  const collection = readText(body.collection);
  if (!collection) fieldErrors.collection = "Pick the shelf this product belongs to.";

  const parsedPrice = readNumber(body.price);
  if (parsedPrice === undefined || parsedPrice <= 0) {
    fieldErrors.price = "Enter a price greater than 0.";
  } else if (parsedPrice > 10_000_000) {
    fieldErrors.price = "That price looks too high.";
  }
  const price = parsedPrice !== undefined ? Math.round(parsedPrice * 100) / 100 : 0;

  const weight = readText(body.weight);
  if (!weight) fieldErrors.weight = "Add the pack weight, e.g. 500 g.";
  if (weight.length > 60) fieldErrors.weight = "Keep the weight under 60 characters.";

  const meta = readText(body.meta) || undefined;
  if (meta && meta.length > 120) fieldErrors.meta = "Keep the meta note under 120 characters.";
  const tag = readText(body.tag) || undefined;
  if (tag && tag.length > 60) fieldErrors.tag = "Keep the tag under 60 characters.";

  const image = readText(body.image);
  if (!isUsableImageSrc(image)) {
    fieldErrors.image = "Add a product image — upload one or paste a /path or https:// URL.";
  }
  const imageAlt = readText(body.imageAlt) || name;

  const short = readText(body.short) || name;
  if (short.length > 500) fieldErrors.short = "Keep the summary under 500 characters.";

  const description = readText(body.description) || short;
  if (description.length > 5000) fieldErrors.description = "Keep the description under 5,000 characters.";

  const notes = readStringList(body.notes).slice(0, 8);

  const heatValue =
    body.heat === undefined || body.heat === null || body.heat === ""
      ? 0
      : readNumber(body.heat);
  if (
    heatValue === undefined ||
    ![0, 1, 2, 3].includes(heatValue) ||
    !Number.isInteger(heatValue)
  ) {
    fieldErrors.heat = "Pick a heat level between 0 and 3.";
  }

  const usage = readText(body.usage) || short;
  if (usage.length > 3000) fieldErrors.usage = "Keep usage under 3,000 characters.";

  const ingredients = readText(body.ingredients) || "See pack for details.";
  if (ingredients.length > 3000) fieldErrors.ingredients = "Keep ingredients under 3,000 characters.";

  if (Object.keys(fieldErrors).length > 0) fail(fieldErrors);

  return {
    slug,
    name,
    collection,
    price,
    weight,
    ...(meta ? { meta } : {}),
    ...(tag ? { tag } : {}),
    image,
    imageAlt,
    short,
    description,
    ...(readText(body.descriptionHtml) ? { descriptionHtml: readText(body.descriptionHtml) } : {}),
    notes,
    heat: (heatValue as 0 | 1 | 2 | 3),
    usage,
    ingredients,
    ...(readBoolean(body.bestseller) ? { bestseller: true } : {}),
    ...(readBoolean(body.deal) ? { deal: true } : {}),
  };
}

async function assertProductSlugUnique(
  products: Awaited<ReturnType<typeof getProductsCollection>>,
  slug: string,
  excludeId?: string,
): Promise<void> {
  const query = excludeId ? { slug, id: { $ne: excludeId } } : { slug };
  const duplicate = await products.findOne(query);
  if (duplicate) {
    throw new AdminDataError("A product with this slug already exists.", 409, {
      slug: "This slug is already in use by another product.",
    });
  }
}

async function assertCategoryExists(
  categories: Awaited<ReturnType<typeof getCategoriesCollection>>,
  slug: string,
): Promise<void> {
  const existing = await categories.findOne({ slug });
  if (!existing) {
    throw new AdminDataError("Pick an existing shelf for this product.", 422, {
      collection: "That shelf does not exist anymore. Pick another one.",
    });
  }
}

export async function createProduct(raw: unknown): Promise<ProductRecord> {
  const db = await connect();
  const products = await getProductsCollection(db);
  const categories = await getCategoriesCollection(db);
  const input = parseProductInput(raw);

  await assertProductSlugUnique(products, input.slug);
  await assertCategoryExists(categories, input.collection);

  let id = input.slug;
  if (await products.findOne({ id })) {
    id = randomUUID();
  }

  const now = new Date();
  if (input.deal) {
    await products.updateMany(
      { deal: true },
      { $set: { deal: false, updatedAt: now } },
    );
  }

  const record: ProductRecord = { ...input, id, createdAt: now, updatedAt: now };
  try {
    await products.insertOne(record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A product with this slug already exists.", 409, {
        slug: "This slug is already in use by another product.",
      });
    }
    throw error;
  }

  revalidate(CACHE_TAGS.products);
  return record;
}

export async function updateProduct(id: string, raw: unknown): Promise<ProductRecord> {
  const db = await connect();
  const products = await getProductsCollection(db);
  const categories = await getCategoriesCollection(db);
  const existing = await products.findOne({ id });
  if (!existing) {
    throw new AdminDataError("That product could not be found.", 404);
  }

  const input = parseProductInput(raw);
  await assertProductSlugUnique(products, input.slug, id);
  await assertCategoryExists(categories, input.collection);

  const now = new Date();
  if (input.deal) {
    await products.updateMany(
      { deal: true, id: { $ne: id } },
      { $set: { deal: false, updatedAt: now } },
    );
  }

  const record: ProductRecord = {
    ...input,
    id,
    createdAt: existing.createdAt ?? now,
    updatedAt: now,
  };

  try {
    await products.replaceOne({ id }, record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A product with this slug already exists.", 409, {
        slug: "This slug is already in use by another product.",
      });
    }
    throw error;
  }

  revalidate(CACHE_TAGS.products);
  return record;
}

export async function deleteProduct(id: string): Promise<{ id: string }> {
  const db = await connect();
  const products = await getProductsCollection(db);
  const result = await products.deleteOne({ id });
  if (!result.deletedCount) {
    throw new AdminDataError("That product could not be found.", 404);
  }
  revalidate(CACHE_TAGS.products);
  return { id };
}

/* --------------------------------- Blogs --------------------------------- */

function seedArticleRecords(): ArticleRecord[] {
  return seedArticles.map((article) => ({ ...article, id: article.slug }));
}

function sortArticleRecords(items: ArticleRecord[]): ArticleRecord[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

export async function listAdminArticles(): Promise<
  WithSource<{ articles: ArticleRecord[] }>
> {
  const result = await readOrFallback(
    async (db) => {
      const articles = await getArticlesCollection(db);
      const docs = await articles
        .find({}, { projection: { _id: 0 } })
        .sort({ date: -1 })
        .toArray();
      return sortArticleRecords(docs as unknown as ArticleRecord[]);
    },
    () => sortArticleRecords(seedArticleRecords()),
  );
  return {
    articles: result.data,
    source: result.source,
    warning: result.warning,
  };
}

export async function getAdminArticle(
  id: string,
): Promise<WithSource<{ article: ArticleRecord }>> {
  const result = await readOrFallback(
    async (db) => {
      const articles = await getArticlesCollection(db);
      const doc = await articles.findOne({ id }, { projection: { _id: 0 } });
      return (doc as unknown as ArticleRecord | null) ?? null;
    },
    () => seedArticleRecords().find((item) => item.id === id) ?? null,
  );
  if (!result.data) {
    throw new AdminDataError("That story could not be found.", 404);
  }
  return {
    article: result.data,
    source: result.source,
    warning: result.warning,
  };
}

export type ArticleInput = Omit<Article, "dateLabel" | "id">;

function parseArticleSections(
  raw: unknown,
  fieldErrors: Record<string, string>,
): ArticleSection[] {
  if (!Array.isArray(raw)) {
    fieldErrors.sections = "Add at least one section to the story.";
    return [];
  }

  const sections: ArticleSection[] = [];

  raw.forEach((item, index) => {
    if (typeof item !== "object" || item === null) {
      fieldErrors.sections = "One of the story sections is invalid.";
      return;
    }
    const section = item as Record<string, unknown>;
    const heading = readText(section.heading) || undefined;
    const paragraphs = readParagraphList(section.paragraphs);
    const list = readStringList(section.list);
    const tip = readText(section.tip) || undefined;

    if (!heading && paragraphs.length === 0 && list.length === 0 && !tip) return;

    if (paragraphs.length === 0 && list.length === 0) {
      fieldErrors.sections = `Section ${index + 1} needs a paragraph or a list.`;
      return;
    }

    sections.push({
      ...(heading ? { heading } : {}),
      paragraphs,
      ...(list.length > 0 ? { list } : {}),
      ...(tip ? { tip } : {}),
    });
  });

  if (fieldErrors.sections) return sections;
  if (sections.length === 0) {
    fieldErrors.sections = "Add at least one section with a paragraph.";
  }
  return sections;
}

function parseArticleRecipe(
  raw: unknown,
  fieldErrors: Record<string, string>,
): ArticleRecipe | undefined {
  if (raw === undefined || raw === null || raw === "") return undefined;
  if (typeof raw !== "object" || Array.isArray(raw)) {
    fieldErrors.recipe = "The recipe details are invalid.";
    return undefined;
  }
  const recipe = raw as Record<string, unknown>;
  const title = readText(recipe.title);
  const meta = readText(recipe.meta);
  const ingredients = readStringList(recipe.ingredients);
  const steps = readStringList(recipe.steps);
  const note = readText(recipe.note) || undefined;

  if (!title && !meta && ingredients.length === 0 && steps.length === 0 && !note) {
    return undefined;
  }
  if (!title) fieldErrors["recipe.title"] = "Give the recipe a title.";
  if (!meta) fieldErrors["recipe.meta"] = "Add recipe meta, e.g. Serves 4 · 30 minutes.";
  if (ingredients.length === 0) fieldErrors["recipe.ingredients"] = "Add at least one ingredient.";
  if (steps.length === 0) fieldErrors["recipe.steps"] = "Add at least one step.";

  return {
    title,
    meta,
    ingredients,
    steps,
    ...(note ? { note } : {}),
  };
}

function parseArticleInput(raw: unknown): ArticleInput {
  const body = asRecord(raw);
  const fieldErrors: Record<string, string> = {};

  const title = readText(body.title);
  if (title.length < 4) fieldErrors.title = "Enter a story title (at least 4 characters).";
  if (title.length > 160) fieldErrors.title = "Keep the title under 160 characters.";

  const slug = normalizeSlug(body.slug, title, fieldErrors);

  const excerpt = readText(body.excerpt);
  if (excerpt.length < 10) fieldErrors.excerpt = "Write a short excerpt (at least 10 characters).";
  if (excerpt.length > 600) fieldErrors.excerpt = "Keep the excerpt under 600 characters.";

  const category = readText(body.category);
  if (!category) fieldErrors.category = "Add or pick a category.";
  else if (!ARTICLE_CATEGORIES.includes(category)) {
    fieldErrors.category = "Pick a category from the journal list.";
  }
  if (category.length > 80) fieldErrors.category = "Keep the category under 80 characters.";

  const lesson = readText(body.lesson) || undefined;
  if (lesson && lesson.length > 60) fieldErrors.lesson = "Keep the lesson label under 60 characters.";

  const date = readText(body.date);
  const parsedDate = parseIsoDate(date);
  if (!parsedDate) fieldErrors.date = "Pick a valid date (YYYY-MM-DD).";

  const readTime = readNumber(body.readTime);
  if (readTime === undefined || readTime < 1 || readTime > 120 || !Number.isInteger(readTime)) {
    fieldErrors.readTime = "Read time should be a whole number of minutes (1–120).";
  }

  const image = readText(body.image);
  if (!isUsableImageSrc(image)) {
    fieldErrors.image = "Add a cover image — upload one or paste a /path or https:// URL.";
  }
  const imageAlt = readText(body.imageAlt) || title;

  const tags = readStringList(body.tags).slice(0, 12);
  const sections = parseArticleSections(body.sections, fieldErrors);
  const recipe = parseArticleRecipe(body.recipe, fieldErrors);
  const relatedProducts = readStringList(body.relatedProducts).slice(0, 12);

  const optionalText = (key: string, max = 2000) => {
    const value = readText(body[key]);
    if (value.length > max) fieldErrors[key] = `Keep ${key} under ${max} characters.`;
    return value || undefined;
  };
  const visitUrl = optionalText("visitUrl", 500);
  const videoUrl = optionalText("videoUrl", 500);
  const publishAt = optionalText("publishAt", 40);
  const contentHtml = optionalText("contentHtml", 200000);

  if (Object.keys(fieldErrors).length > 0) fail(fieldErrors);

  return {
    slug,
    title,
    excerpt,
    category,
    ...(lesson ? { lesson } : {}),
    date,
    ...(publishAt ? { publishAt } : {}),
    readTime: readTime as number,
    image,
    imageAlt,
    tags,
    sections,
    ...(contentHtml ? { contentHtml } : {}),
    ...(visitUrl ? { visitUrl } : {}),
    ...(videoUrl ? { videoUrl } : {}),
    ...(recipe ? { recipe } : {}),
    relatedProducts,
  };
}

async function assertArticleSlugUnique(
  articles: Awaited<ReturnType<typeof getArticlesCollection>>,
  slug: string,
  excludeId?: string,
): Promise<void> {
  const query = excludeId ? { slug, id: { $ne: excludeId } } : { slug };
  const duplicate = await articles.findOne(query);
  if (duplicate) {
    throw new AdminDataError("A story with this slug already exists.", 409, {
      slug: "This slug is already in use by another story.",
    });
  }
}

export async function createArticle(raw: unknown): Promise<ArticleRecord> {
  const db = await connect();
  const articles = await getArticlesCollection(db);
  const input = parseArticleInput(raw);

  await assertArticleSlugUnique(articles, input.slug);

  let id = input.slug;
  if (await articles.findOne({ id })) {
    id = randomUUID();
  }

  const now = new Date();
  const record: ArticleRecord = {
    ...input,
    dateLabel: formatDateLabel(input.date),
    id,
    createdAt: now,
    updatedAt: now,
  };

  try {
    await articles.insertOne(record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A story with this slug already exists.", 409, {
        slug: "This slug is already in use by another story.",
      });
    }
    throw error;
  }

  revalidate(CACHE_TAGS.blogs);
  return record;
}

export async function updateArticle(id: string, raw: unknown): Promise<ArticleRecord> {
  const db = await connect();
  const articles = await getArticlesCollection(db);
  const existing = await articles.findOne({ id });
  if (!existing) {
    throw new AdminDataError("That story could not be found.", 404);
  }

  const input = parseArticleInput(raw);
  await assertArticleSlugUnique(articles, input.slug, id);

  const now = new Date();
  const record: ArticleRecord = {
    ...input,
    dateLabel: formatDateLabel(input.date),
    id,
    createdAt: existing.createdAt ?? now,
    updatedAt: now,
  };

  try {
    await articles.replaceOne({ id }, record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A story with this slug already exists.", 409, {
        slug: "This slug is already in use by another story.",
      });
    }
    throw error;
  }

  revalidate(CACHE_TAGS.blogs);
  return record;
}

export async function deleteArticle(id: string): Promise<{ id: string }> {
  const db = await connect();
  const articles = await getArticlesCollection(db);
  const result = await articles.deleteOne({ id });
  if (!result.deletedCount) {
    throw new AdminDataError("That story could not be found.", 404);
  }
  revalidate(CACHE_TAGS.blogs);
  return { id };
}

/* -------------------------------- Settings ------------------------------- */

export async function getAdminSettings(): Promise<
  WithSource<{ settings: SiteIdentity }>
> {
  const result = await readOrFallback(
    async (db) => {
      const settings = await getSettingsCollection(db);
      const doc = await settings.findOne({ _id: "identity" });
      if (!doc) return SITE;
      const { _id: _ignoredId, updatedAt: _updatedAt, ...stored } =
        doc as SettingsRecord & { _id: string };
      void _ignoredId;
      void _updatedAt;
      return { ...SITE, ...stored };
    },
    () => SITE,
  );
  return {
    settings: result.data,
    source: result.source,
    warning: result.warning,
  };
}

function parseSettingsInput(raw: unknown): SiteIdentity {
  const body = asRecord(raw);
  const fieldErrors: Record<string, string> = {};

  const name = readText(body.name);
  if (name.length < 2) fieldErrors.name = "Enter the business name.";
  if (name.length > 80) fieldErrors.name = "Keep the name under 80 characters.";

  const tagline = readText(body.tagline);
  if (tagline.length < 2) fieldErrors.tagline = "Add the brand tagline.";
  if (tagline.length > 140) fieldErrors.tagline = "Keep the tagline under 140 characters.";

  const since = readNumber(body.since);
  if (since === undefined || !Number.isInteger(since) || since < 1900 || since > 2100) {
    fieldErrors.since = "Enter the founding year, e.g. 2021.";
  }

  const phoneDisplay = readText(body.phoneDisplay);
  const normalizedPrimaryPhone = normalizeIndianMobile(phoneDisplay);
  const phoneDigits = normalizedPrimaryPhone ?? phoneDisplay.replace(/\D/g, "");
  if (!normalizedPrimaryPhone) {
    fieldErrors.phoneDisplay =
      getIndianMobileError(phoneDisplay) ??
      "Enter a valid 10-digit Indian mobile number.";
  }
  const phoneHref = readText(body.phoneHref) || `tel:+91${phoneDigits}`;
  if (!/^tel:\+?[0-9]{10,15}$/.test(phoneHref)) {
    fieldErrors.phoneHref = "Use a tel: link like tel:+918850269277.";
  }

  const phoneDisplaySecondaryRaw = readText(body.phoneDisplaySecondary);
  const phoneDisplaySecondary =
    phoneDisplaySecondaryRaw && phoneDisplaySecondaryRaw.trim()
      ? phoneDisplaySecondaryRaw.trim()
      : undefined;
  const normalizedSecondaryPhone = phoneDisplaySecondary
    ? normalizeIndianMobile(phoneDisplaySecondary)
    : null;
  if (phoneDisplaySecondary) {
    if (!normalizedSecondaryPhone) {
      fieldErrors.phoneDisplaySecondary =
        getIndianMobileError(phoneDisplaySecondary) ??
        "Enter a valid 10-digit Indian mobile number.";
    }
  }
  const phoneHrefSecondaryRaw = readText(body.phoneHrefSecondary);
  const phoneHrefSecondary =
    phoneHrefSecondaryRaw && phoneHrefSecondaryRaw.trim()
      ? phoneHrefSecondaryRaw.trim()
      : normalizedSecondaryPhone
        ? `tel:+91${normalizedSecondaryPhone}`
        : undefined;
  if (phoneHrefSecondary && !/^tel:\+?[0-9]{10,15}$/.test(phoneHrefSecondary)) {
    fieldErrors.phoneHrefSecondary =
      "Use a tel: link like tel:+918850269277.";
  }

  const whatsappHref =
    readText(body.whatsappHref) ||
    `https://wa.me/91${phoneDigits}?text=${encodeURIComponent(
      `Hello ${name || "Rasvira"}, I have a question`,
    )}`;
  if (!isHttpUrl(whatsappHref)) {
    fieldErrors.whatsappHref = "Use a full https:// link (wa.me works well).";
  }

  const email = readText(body.email).toLowerCase();
  const emailError = getEmailError(email);
  if (emailError) fieldErrors.email = emailError;

  const enquiryEmailRaw = readText(body.enquiryEmail).toLowerCase();
  const enquiryEmail = enquiryEmailRaw || email;
  const enquiryEmailError = getEmailError(enquiryEmail);
  if (enquiryEmailError) fieldErrors.enquiryEmail = enquiryEmailError;

  const addressLines = readStringList(body.addressLines).slice(0, 4);
  if (addressLines.length === 0) fieldErrors.addressLines = "Add at least one address line.";

  const kitchenHours = readText(body.kitchenHours);
  if (!kitchenHours) fieldErrors.kitchenHours = "Add kitchen hours.";
  if (kitchenHours.length > 120) fieldErrors.kitchenHours = "Keep kitchen hours under 120 characters.";

  const careHours = readText(body.careHours);
  if (!careHours) fieldErrors.careHours = "Add care/desk hours.";
  if (careHours.length > 120) fieldErrors.careHours = "Keep care hours under 120 characters.";

  const mapsHref =
    readText(body.mapsHref) ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      addressLines.join(", "),
    )}`;
  if (!isHttpUrl(mapsHref)) {
    fieldErrors.mapsHref = "Use a full https:// Google Maps link.";
  }

  if (Object.keys(fieldErrors).length > 0) fail(fieldErrors);

  return {
    name,
    tagline,
    since: since as number,
    phoneDisplay,
    phoneHref,
    phoneDisplaySecondary,
    phoneHrefSecondary,
    whatsappHref,
    email,
    enquiryEmail,
    addressLines,
    kitchenHours,
    careHours,
    mapsHref,
  };
}

export async function updateSettings(raw: unknown): Promise<SiteIdentity> {
  const db = await connect();
  const input = parseSettingsInput(raw);
  const settings = await getSettingsCollection(db);
  const now = new Date();

  await settings.updateOne(
    { _id: "identity" },
    { $set: { ...input, updatedAt: now } },
    { upsert: true },
  );

  revalidate(CACHE_TAGS.site);
  return input;
}

/* ------------------------------- Enquiries ------------------------------- */

export type AdminEnquiry = Omit<EnquiryRecord, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

export type EnquiryCounts = {
  total: number;
  new: number;
  contacted: number;
  closed: number;
};

const ENQUIRY_STATUSES: EnquiryStatus[] = ["new", "contacted", "closed"];

function toIso(value: Date | string | undefined): string {
  if (!value) return new Date(0).toISOString();
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime())
    ? new Date(0).toISOString()
    : date.toISOString();
}

function serializeEnquiry(record: EnquiryRecord): AdminEnquiry {
  const { createdAt, updatedAt, ...rest } = record;
  return {
    ...rest,
    createdAt: toIso(createdAt),
    updatedAt: toIso(updatedAt),
  };
}

const EMPTY_ENQUIRY_COUNTS: EnquiryCounts = {
  total: 0,
  new: 0,
  contacted: 0,
  closed: 0,
};

export async function listAdminEnquiries(options?: {
  status?: string;
}): Promise<
  WithSource<{ enquiries: AdminEnquiry[]; counts: EnquiryCounts }>
> {
  const statusFilter =
    options?.status && (ENQUIRY_STATUSES as string[]).includes(options.status)
      ? (options.status as EnquiryStatus)
      : undefined;

  const result = await readOrFallback(
    async (db) => {
      const enquiries = await getEnquiriesCollection(db);
      const filter = statusFilter ? { status: statusFilter } : {};
      const [docs, total, newCount, contacted, closed] = await Promise.all([
        enquiries
          .find(filter, { projection: { _id: 0 } })
          .sort({ createdAt: -1 })
          .limit(500)
          .toArray(),
        enquiries.countDocuments({}),
        enquiries.countDocuments({ status: "new" }),
        enquiries.countDocuments({ status: "contacted" }),
        enquiries.countDocuments({ status: "closed" }),
      ]);
      return {
        enquiries: (docs as unknown as EnquiryRecord[]).map(serializeEnquiry),
        counts: { total, new: newCount, contacted, closed },
      };
    },
    () => ({ enquiries: [], counts: { ...EMPTY_ENQUIRY_COUNTS } }),
  );

  return {
    enquiries: result.data.enquiries,
    counts: result.data.counts,
    source: result.source,
    warning: result.warning,
  };
}

export async function updateEnquiryStatus(
  id: string,
  rawStatus: unknown,
): Promise<AdminEnquiry> {
  const status = readText(rawStatus) as EnquiryStatus;
  if (!ENQUIRY_STATUSES.includes(status)) {
    throw new AdminDataError("Pick a valid enquiry status.", 422, {
      status: "Status must be new, contacted or closed.",
    });
  }

  const db = await connect();
  const enquiries = await getEnquiriesCollection(db);
  const updated = await enquiries.findOneAndUpdate(
    { id },
    { $set: { status, updatedAt: new Date() } },
    { returnDocument: "after", projection: { _id: 0 } },
  );
  if (!updated) {
    throw new AdminDataError("That enquiry could not be found.", 404);
  }
  return serializeEnquiry(updated as unknown as EnquiryRecord);
}

export async function deleteEnquiry(id: string): Promise<{ id: string }> {
  const db = await connect();
  const enquiries = await getEnquiriesCollection(db);
  const result = await enquiries.deleteOne({ id });
  if (!result.deletedCount) {
    throw new AdminDataError("That enquiry could not be found.", 404);
  }
  return { id };
}

/* --------------------------------- Orders -------------------------------- */

export type AdminOrder = Omit<OrderRecord, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

export type OrderCounts = {
  total: number;
  new: number;
  confirmed: number;
  packed: number;
  shipped: number;
  delivered: number;
  cancelled: number;
};

const ORDER_STATUSES: OrderStatus[] = [
  "new",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

function serializeOrder(record: OrderRecord): AdminOrder {
  const { createdAt, updatedAt, ...rest } = record;
  return {
    ...rest,
    createdAt: toIso(createdAt),
    updatedAt: toIso(updatedAt),
  };
}

const EMPTY_ORDER_COUNTS: OrderCounts = {
  total: 0,
  new: 0,
  confirmed: 0,
  packed: 0,
  shipped: 0,
  delivered: 0,
  cancelled: 0,
};

export async function listAdminOrders(options?: {
  status?: string;
}): Promise<WithSource<{ orders: AdminOrder[]; counts: OrderCounts }>> {
  const statusFilter =
    options?.status && (ORDER_STATUSES as string[]).includes(options.status)
      ? (options.status as OrderStatus)
      : undefined;

  const result = await readOrFallback(
    async (db) => {
      const orders = await getOrdersCollection(db);
      const filter = statusFilter ? { status: statusFilter } : {};
      const [
        docs,
        total,
        newCount,
        confirmed,
        packed,
        shipped,
        delivered,
        cancelled,
      ] = await Promise.all([
        orders
          .find(filter, { projection: { _id: 0 } })
          .sort({ createdAt: -1 })
          .limit(500)
          .toArray(),
        orders.countDocuments({}),
        orders.countDocuments({ status: "new" }),
        orders.countDocuments({ status: "confirmed" }),
        orders.countDocuments({ status: "packed" }),
        orders.countDocuments({ status: "shipped" }),
        orders.countDocuments({ status: "delivered" }),
        orders.countDocuments({ status: "cancelled" }),
      ]);
      return {
        orders: (docs as unknown as OrderRecord[]).map(serializeOrder),
        counts: {
          total,
          new: newCount,
          confirmed,
          packed,
          shipped,
          delivered,
          cancelled,
        },
      };
    },
    () => ({ orders: [], counts: { ...EMPTY_ORDER_COUNTS } }),
  );

  return {
    orders: result.data.orders,
    counts: result.data.counts,
    source: result.source,
    warning: result.warning,
  };
}

export async function getAdminOrder(
  id: string,
): Promise<WithSource<{ order: AdminOrder | null }>> {
  const result = await readOrFallback(
    async (db) => {
      const orders = await getOrdersCollection(db);
      const order = await orders.findOne(
        { id },
        { projection: { _id: 0 } },
      );
      return {
        order: order ? serializeOrder(order as unknown as OrderRecord) : null,
      };
    },
    () => ({ order: null }),
  );
  return {
    order: result.data.order,
    source: result.source,
    warning: result.warning,
  };
}

export async function updateOrderStatus(
  id: string,
  rawStatus: unknown,
): Promise<AdminOrder> {
  const status = readText(rawStatus) as OrderStatus;
  if (!ORDER_STATUSES.includes(status)) {
    throw new AdminDataError("Pick a valid order status.", 422, {
      status: "Status must be new, confirmed, packed, shipped, delivered or cancelled.",
    });
  }

  const db = await connect();
  const orders = await getOrdersCollection(db);
  const updated = await orders.findOneAndUpdate(
    { id },
    { $set: { status, updatedAt: new Date() } },
    { returnDocument: "after", projection: { _id: 0 } },
  );
  if (!updated) {
    throw new AdminDataError("That order could not be found.", 404);
  }
  return serializeOrder(updated as unknown as OrderRecord);
}

export async function deleteOrder(id: string): Promise<{ id: string }> {
  const db = await connect();
  const orders = await getOrdersCollection(db);
  const result = await orders.deleteOne({ id });
  if (!result.deletedCount) {
    throw new AdminDataError("That order could not be found.", 404);
  }
  return { id };
}

/* --------------------------------- Stats --------------------------------- */

export type AdminStats = WithSource<{
  enquiries: number;
  newEnquiries: number;
  products: number;
  categories: number;
  blogs: number;
  deal: { id: string; name: string; slug: string } | null;
  site: SiteIdentity;
  recentEnquiries: AdminEnquiry[];
}>;

function fallbackStats(): Omit<AdminStats, "source" | "warning"> {
  const deal = seedProducts.find((product) => product.deal) ?? seedProducts[0];
  return {
    enquiries: 0,
    newEnquiries: 0,
    products: seedProducts.length,
    categories: seedCollections.length,
    blogs: seedArticles.length,
    deal: deal ? { id: deal.id, name: deal.name, slug: deal.slug } : null,
    site: SITE,
    recentEnquiries: [],
  };
}

export async function getAdminStats(): Promise<AdminStats> {
  const result = await readOrFallback(
    async (db) => {
      const [categories, products, articles, enquiries, settings] =
        await Promise.all([
          getCategoriesCollection(db),
          getProductsCollection(db),
          getArticlesCollection(db),
          getEnquiriesCollection(db),
          getSettingsCollection(db),
        ]);

      const [
        categoryCount,
        productCount,
        blogCount,
        enquiryCount,
        newEnquiryCount,
        dealDoc,
        recentDocs,
        settingsDoc,
      ] = await Promise.all([
        categories.countDocuments({}),
        products.countDocuments({}),
        articles.countDocuments({}),
        enquiries.countDocuments({}),
        enquiries.countDocuments({ status: "new" }),
        products.findOne(
          { deal: true },
          { projection: { _id: 0, id: 1, name: 1, slug: 1 } },
        ),
        enquiries
          .find({}, { projection: { _id: 0 } })
          .sort({ createdAt: -1 })
          .limit(6)
          .toArray(),
        settings.findOne({ _id: "identity" }),
      ]);

      let site: SiteIdentity = SITE;
      if (settingsDoc) {
        const { _id: _ignoredId, updatedAt: _updatedAt, ...stored } =
          settingsDoc as SettingsRecord & { _id: string };
        void _ignoredId;
        void _updatedAt;
        site = { ...SITE, ...stored };
      }

      return {
        enquiries: enquiryCount,
        newEnquiries: newEnquiryCount,
        products: productCount,
        categories: categoryCount,
        blogs: blogCount,
        deal: dealDoc
          ? {
              id: String((dealDoc as { id?: unknown }).id ?? ""),
              name: String((dealDoc as { name?: unknown }).name ?? ""),
              slug: String((dealDoc as { slug?: unknown }).slug ?? ""),
            }
          : null,
        site,
        recentEnquiries: (recentDocs as unknown as EnquiryRecord[]).map(
          serializeEnquiry,
        ),
      };
    },
    fallbackStats,
  );

  return {
    ...result.data,
    source: result.source,
    warning: result.warning,
  };
}

/* ------------------------------ Testimonials ---------------------------- */

function seedTestimonialRecords(): TestimonialRecord[] {
  return REVIEWS.map((review, index) => ({
    id: `review-${index + 1}`,
    quote: review.quote,
    name: review.name,
    meta: review.meta,
    image: review.image,
    imageAlt: review.imageAlt || `${review.name}, ${review.meta}`,
    order: index + 1,
  }));
}

function sortTestimonialRecords(items: TestimonialRecord[]): TestimonialRecord[] {
  return [...items].sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999) || a.name.localeCompare(b.name),
  );
}

export async function listAdminTestimonials(): Promise<
  WithSource<{ testimonials: TestimonialRecord[] }>
> {
  const result = await readOrFallback(
    async (db) => {
      const testimonials = await getTestimonialsCollection(db);
      const docs = await testimonials
        .find({}, { projection: { _id: 0 } })
        .toArray();
      return sortTestimonialRecords(docs as unknown as TestimonialRecord[]);
    },
    () => sortTestimonialRecords(seedTestimonialRecords()),
  );
  return {
    testimonials: result.data,
    source: result.source,
    warning: result.warning,
  };
}

export async function getAdminTestimonial(
  id: string,
): Promise<WithSource<{ testimonial: TestimonialRecord }>> {
  const result = await readOrFallback(
    async (db) => {
      const testimonials = await getTestimonialsCollection(db);
      const doc = await testimonials.findOne(
        { id },
        { projection: { _id: 0 } },
      );
      return (doc as unknown as TestimonialRecord | null) ?? null;
    },
    () => seedTestimonialRecords().find((item) => item.id === id) ?? null,
  );
  if (!result.data) {
    throw new AdminDataError("That testimonial could not be found.", 404);
  }
  return {
    testimonial: result.data,
    source: result.source,
    warning: result.warning,
  };
}

export type TestimonialInput = Omit<TestimonialRecord, "id" | "createdAt" | "updatedAt">;

function parseTestimonialInput(raw: unknown): TestimonialInput {
  const body = asRecord(raw);
  const fieldErrors: Record<string, string> = {};

  const name = readText(body.name);
  if (name.length < 2) fieldErrors.name = "Enter a name (at least 2 characters).";
  if (name.length > 80) fieldErrors.name = "Keep the name under 80 characters.";

  const meta = readText(body.meta);
  if (meta.length < 2) fieldErrors.meta = "Enter a role or location (at least 2 characters).";
  if (meta.length > 120) fieldErrors.meta = "Keep the role or location under 120 characters.";

  const quote = readText(body.quote);
  if (quote.length < 10) fieldErrors.quote = "Write at least 10 characters for the quote.";
  if (quote.length > 800) fieldErrors.quote = "Keep the quote under 800 characters.";

  const image = readText(body.image);
  if (!isUsableImageSrc(image)) fieldErrors.image = "Add a photo — upload one or paste a /path or https:// URL.";

  const imageAlt = readText(body.imageAlt);
  if (imageAlt.length > 200) fieldErrors.imageAlt = "Keep the photo alt text under 200 characters.";

  let order: number | undefined;
  if (readText(body.order)) {
    const parsed = Number.parseInt(readText(body.order), 10);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 999) {
      fieldErrors.order = "Use a whole number from 1 to 999.";
    } else {
      order = parsed;
    }
  }

  if (Object.keys(fieldErrors).length) fail(fieldErrors);

  return {
    name,
    meta,
    quote,
    image,
    ...(imageAlt ? { imageAlt } : {}),
    ...(order ? { order } : {}),
  };
}

async function nextTestimonialOrder(testimonials: Awaited<ReturnType<typeof getTestimonialsCollection>>): Promise<number> {
  const docs = await testimonials.find({}, { projection: { order: 1 } }).toArray();
  const highest = docs.reduce((max, doc) => {
    const value = Number(doc?.order);
    return Number.isFinite(value) && value > max ? value : max;
  }, 0);
  return highest + 1;
}

export async function createTestimonial(raw: unknown): Promise<TestimonialRecord> {
  const db = await connect();
  const testimonials = await getTestimonialsCollection(db);
  const input = parseTestimonialInput(raw);
  const record: TestimonialRecord = {
    ...input,
    order: input.order ?? (await nextTestimonialOrder(testimonials)),
    id: randomUUID(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  try {
    await testimonials.insertOne(record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A testimonial with this id already exists.", 409);
    }
    throw error;
  }

  revalidate(CACHE_TAGS.testimonials);
  return record;
}

export async function updateTestimonial(id: string, raw: unknown): Promise<TestimonialRecord> {
  const db = await connect();
  const testimonials = await getTestimonialsCollection(db);
  const existing = await testimonials.findOne({ id });
  if (!existing) {
    throw new AdminDataError("That testimonial could not be found.", 404);
  }

  const input = parseTestimonialInput(raw);

  if (input.order !== undefined && input.order !== existing.order) {
    const duplicate = await testimonials.findOne(
      { id: { $ne: id }, order: input.order },
    );
    if (duplicate) {
      throw new AdminDataError("That order number is already used by another testimonial.", 409, {
        order: "Use a different order number.",
      });
    }
  }

  const now = new Date();
  const record: TestimonialRecord = {
    ...input,
    order: input.order ?? existing.order,
    id: existing.id,
    createdAt: existing.createdAt ?? now,
    updatedAt: now,
  };

  try {
    await testimonials.replaceOne({ id }, record);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AdminDataError("A testimonial with this id already exists.", 409);
    }
    throw error;
  }

  revalidate(CACHE_TAGS.testimonials);
  return record;
}

export async function deleteTestimonial(id: string): Promise<{ id: string }> {
  const db = await connect();
  const testimonials = await getTestimonialsCollection(db);
  const existing = await testimonials.findOne({ id });
  if (!existing) {
    throw new AdminDataError("That testimonial could not be found.", 404);
  }

  await testimonials.deleteOne({ id });
  revalidate(CACHE_TAGS.testimonials);
  return { id };
}
