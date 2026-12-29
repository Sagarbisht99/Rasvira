import "server-only";

import {
  MongoClient,
  type Db,
  type Collection as MongoCollection,
} from "mongodb";
import {
  collections as seedCollections,
  products as seedProducts,
  type Collection,
  type Product,
} from "./catalog-data";
import { articles as seedArticles, type Article } from "./journal-data";
import { REVIEWS, SITE, type SiteIdentity } from "./site-data";

export type CategoryRecord = Collection & {
  id: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type ProductRecord = Product & {
  createdAt?: Date;
  updatedAt?: Date;
};

export type ArticleRecord = Article & {
  id: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type SettingsRecord = SiteIdentity & {
  updatedAt?: Date;
};

export type TestimonialRecord = {
  id: string;
  quote: string;
  name: string;
  meta: string;
  image: string;
  imageAlt?: string;
  order?: number;
  createdAt?: Date;
  updatedAt?: Date;
};

export type EnquiryStatus = "new" | "contacted" | "closed";
export type EmailStatus = "sent" | "failed" | "skipped";

export type OrderStatus =
  | "new"
  | "confirmed"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type OrderItem = {
  productId: string;
  slug: string;
  name: string;
  weight: string;
  image: string;
  price: number | null;
  quantity: number;
  lineTotal: number | null;
};

export type OrderRecord = {
  id: string;
  orderNumber: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
  items: OrderItem[];
  itemCount: number;
  subtotal: number;
  total: number;
  paymentMethod: "cod";
  paymentStatus: "cod-pending";
  status: OrderStatus;
  enquiryReference?: string;
  emailStatus: EmailStatus;
  emailError?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type EnquiryRecord = {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  spice: string;
  quantity: string;
  message: string;
  topic?: string;
  orderNumber?: string;
  source: string;
  status: EnquiryStatus;
  emailStatus: EmailStatus;
  emailError?: string;
  createdAt: Date;
  updatedAt: Date;
};

type GlobalWithMongo = typeof globalThis & {
  __rasviraMongo?: {
    uri: string;
    client: Promise<MongoClient>;
  };
};

const globalWithMongo = globalThis as GlobalWithMongo;
const SEED_MARKER = "seed_v1";
const SETTINGS_ID = "identity";

export function getMongoUri(): string | undefined {
  const uri = process.env.MONGODB_URI?.trim();
  return uri || undefined;
}

export function isMongoConfigured(): boolean {
  return Boolean(getMongoUri());
}

export function getMongoDbName(): string {
  return process.env.MONGODB_DB?.trim() || "rasvira";
}

export async function getDb(): Promise<Db> {
  const uri = getMongoUri();
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  let state = globalWithMongo.__rasviraMongo;
  if (!state || state.uri !== uri) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
      socketTimeoutMS: 15000,
      maxPoolSize: 10,
    }).connect();
    state = { uri, client };
    globalWithMongo.__rasviraMongo = state;
    client.catch(() => {
      if (globalWithMongo.__rasviraMongo?.client === client) {
        globalWithMongo.__rasviraMongo = undefined;
      }
    });
  }

  try {
    const client = await state.client;
    return client.db(getMongoDbName());
  } catch (error) {
    globalWithMongo.__rasviraMongo = undefined;
    throw error;
  }
}

export async function getCategoriesCollection(
  db: Db,
): Promise<MongoCollection<CategoryRecord>> {
  return db.collection<CategoryRecord>("categories");
}

export async function getProductsCollection(
  db: Db,
): Promise<MongoCollection<ProductRecord>> {
  return db.collection<ProductRecord>("products");
}

export async function getArticlesCollection(
  db: Db,
): Promise<MongoCollection<ArticleRecord>> {
  return db.collection<ArticleRecord>("blogs");
}

export async function getSettingsCollection(
  db: Db,
): Promise<MongoCollection<SettingsRecord & { _id: string }>> {
  return db.collection<SettingsRecord & { _id: string }>("settings");
}

export async function getTestimonialsCollection(
  db: Db,
): Promise<MongoCollection<TestimonialRecord>> {
  return db.collection<TestimonialRecord>("testimonials");
}

export async function getEnquiriesCollection(
  db: Db,
): Promise<MongoCollection<EnquiryRecord>> {
  return db.collection<EnquiryRecord>("enquiries");
}

export async function getOrdersCollection(
  db: Db,
): Promise<MongoCollection<OrderRecord>> {
  return db.collection<OrderRecord>("orders");
}

function publicArticleSeed(article: Article): ArticleRecord {
  return { ...article, id: article.slug };
}

async function createIndexes(db: Db): Promise<void> {
  const categories = await getCategoriesCollection(db);
  const products = await getProductsCollection(db);
  const articles = await getArticlesCollection(db);
  const testimonials = await getTestimonialsCollection(db);
  const enquiries = await getEnquiriesCollection(db);
  const orders = await getOrdersCollection(db);

  await Promise.all([
    categories.createIndex({ id: 1 }, { unique: true }),
    categories.createIndex({ slug: 1 }, { unique: true }),
    products.createIndex({ id: 1 }, { unique: true }),
    products.createIndex({ slug: 1 }, { unique: true }),
    products.createIndex({ collection: 1 }),
    articles.createIndex({ id: 1 }, { unique: true }),
    articles.createIndex({ slug: 1 }, { unique: true }),
    articles.createIndex({ date: -1 }),
    testimonials.createIndex({ id: 1 }, { unique: true }),
    enquiries.createIndex({ createdAt: -1 }),
    enquiries.createIndex({ reference: 1 }, { unique: true }),
    enquiries.createIndex({ status: 1 }),
    orders.createIndex({ id: 1 }, { unique: true }),
    orders.createIndex({ orderNumber: 1 }, { unique: true }),
    orders.createIndex({ createdAt: -1 }),
    orders.createIndex({ status: 1 }),
  ]);
}

async function seedDatabase(db: Db): Promise<void> {
  const meta = db.collection<{ _id: string; seededAt: Date }>("meta");
  const claim = await meta.updateOne(
    { _id: SEED_MARKER },
    { $setOnInsert: { seededAt: new Date() } },
    { upsert: true },
  );
  if (!claim.upsertedCount) return;

  try {
    const now = new Date();

    const categories = await getCategoriesCollection(db);
    if (seedCollections.length) {
      await categories.bulkWrite(
        seedCollections.map((collection) => ({
          updateOne: {
            filter: { id: collection.slug },
            update: {
              $setOnInsert: {
                ...collection,
                id: collection.slug,
                createdAt: now,
                updatedAt: now,
              },
            },
            upsert: true,
          },
        })),
        { ordered: false },
      );
    }

    const products = await getProductsCollection(db);
    if (seedProducts.length) {
      await products.bulkWrite(
        seedProducts.map((product) => ({
          updateOne: {
            filter: { id: product.id },
            update: {
              $setOnInsert: {
                ...product,
                createdAt: now,
                updatedAt: now,
              },
            },
            upsert: true,
          },
        })),
        { ordered: false },
      );
    }

    const articles = await getArticlesCollection(db);
    if (seedArticles.length) {
      await articles.bulkWrite(
        seedArticles.map((article) => ({
          updateOne: {
            filter: { id: article.slug },
            update: {
              $setOnInsert: {
                ...publicArticleSeed(article),
                createdAt: now,
                updatedAt: now,
              },
            },
            upsert: true,
          },
        })),
        { ordered: false },
      );
    }

    const settings = await getSettingsCollection(db);
    await settings.updateOne(
      { _id: SETTINGS_ID },
      {
        $setOnInsert: {
          ...SITE,
          updatedAt: now,
        },
      },
      { upsert: true },
    );
  } catch (error) {
    await meta.deleteOne({ _id: SEED_MARKER });
    throw error;
  }
}

async function seedTestimonials(db: Db): Promise<void> {
  const meta = db.collection<{ _id: string; seededAt: Date }>("meta");
  const claim = await meta.updateOne(
    { _id: "testimonials_seed_v1" },
    { $setOnInsert: { seededAt: new Date() } },
    { upsert: true },
  );
  if (!claim.upsertedCount) return;

  try {
    const testimonials = await getTestimonialsCollection(db);
    if ((await testimonials.countDocuments({}, { limit: 1 })) > 0) return;
    if (!REVIEWS.length) return;

    const now = new Date();
    await testimonials.bulkWrite(
      REVIEWS.map((review, index) => ({
        updateOne: {
          filter: { id: `review-${index + 1}` },
          update: {
            $setOnInsert: {
              id: `review-${index + 1}`,
              quote: review.quote,
              name: review.name,
              meta: review.meta,
              image: review.image,
              imageAlt: review.imageAlt || `${review.name}, ${review.meta}`,
              order: index + 1,
              createdAt: now,
              updatedAt: now,
            },
          },
          upsert: true,
        },
      })),
    );
  } catch (error) {
    await meta.deleteOne({ _id: "testimonials_seed_v1" });
    throw error;
  }
}

type GlobalWithSeed = typeof globalThis & {
  __rasviraSeed?: { uri: string; dbName: string; promise: Promise<void> };
};
const globalWithSeed = globalThis as GlobalWithSeed;

/**
 * Ensures indexes exist and the first-run seed data has been written.
 * Safe to call on every DB-backed read/mutation; work is memoized per process.
 */
export async function ensureDatabaseReady(db: Db): Promise<void> {
  const uri = getMongoUri() ?? "";
  const dbName = db.databaseName;
  const existing = globalWithSeed.__rasviraSeed;
  if (existing && existing.uri === uri && existing.dbName === dbName) {
    return existing.promise;
  }

  const promise = (async () => {
    await createIndexes(db);
    await seedDatabase(db);
    await seedTestimonials(db);
  })();

  globalWithSeed.__rasviraSeed = { uri, dbName, promise };
  try {
    await promise;
  } catch (error) {
    if (globalWithSeed.__rasviraSeed?.promise === promise) {
      globalWithSeed.__rasviraSeed = undefined;
    }
    throw error;
  }
}

/** Removes Mongo's internal `_id` field before returning records to the app. */
export function stripMongoId<T extends object>(
  document: T & { _id?: unknown },
): T {
  const { _id: _ignored, ...rest } = document;
  void _ignored;
  return rest as T;
}
