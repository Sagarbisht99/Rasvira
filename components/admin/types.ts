import type { SiteIdentity } from "@/lib/site-data";
import type {
  ArticleRecord,
  CategoryRecord,
  ProductRecord,
  TestimonialRecord,
} from "@/lib/db";

export type AdminSource = "database" | "fallback";

export type Enriched<T> = T & {
  source: AdminSource;
  warning?: string;
};

export type AdminCategory = CategoryRecord;
export type AdminProduct = ProductRecord;
export type AdminArticle = ArticleRecord;
export type AdminTestimonial = TestimonialRecord;

export type AdminSettings = SiteIdentity;

export type AdminEnquiryStatus = "new" | "contacted" | "closed";
export type AdminEmailStatus = "sent" | "failed" | "skipped";

export type AdminEnquiry = {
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
  status: AdminEnquiryStatus;
  emailStatus: AdminEmailStatus;
  emailError?: string;
  createdAt: string;
  updatedAt: string;
};

export type EnquiryCounts = {
  total: number;
  new: number;
  contacted: number;
  closed: number;
};

export type AdminStats = Enriched<{
  enquiries: number;
  newEnquiries: number;
  products: number;
  categories: number;
  blogs: number;
  deal: { id: string; name: string; slug: string } | null;
  site: SiteIdentity;
  recentEnquiries: AdminEnquiry[];
}>;

export type AdminEnquiriesResult = Enriched<{
  enquiries: AdminEnquiry[];
  counts: EnquiryCounts;
}>;
