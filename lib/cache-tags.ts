export const CACHE_TAGS = {
  site: "site-identity",
  collections: "catalogue-collections",
  products: "catalogue-products",
  blogs: "journal-articles",
  testimonials: "site-testimonials",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];
