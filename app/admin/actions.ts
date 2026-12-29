"use server";

import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import {
  AdminDataError,
  createArticle,
  createCategory,
  createProduct,
  createTestimonial,
  deleteArticle,
  deleteCategory,
  deleteEnquiry,
  deleteOrder,
  deleteProduct,
  deleteTestimonial,
  updateArticle,
  updateCategory,
  updateEnquiryStatus,
  updateOrderStatus,
  updateProduct,
  updateSettings,
  updateTestimonial,
} from "@/lib/admin-data";

export type ActionState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string>;
};

function toState(error: unknown): ActionState {
  if (error instanceof AdminDataError) {
    return { ok: false, message: error.message, fieldErrors: error.fieldErrors };
  }
  console.error("[admin/action]", error);
  return { ok: false, message: "Something went wrong. Please try again." };
}

async function requireAdmin(): Promise<ActionState | null> {
  const session = await getAdminSession();
  if (!session) return { ok: false, message: "Your session has expired. Please sign in again." };
  return null;
}

function text(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value : "";
}

function bool(form: FormData, key: string): boolean {
  const value = form.get(key);
  return value === "true" || value === "on" || value === "1";
}

function list(form: FormData, key: string): string[] {
  return text(form, key)
    .split(/\r?\n/)
    .map((v) => v.trim())
    .filter(Boolean);
}

export async function saveProductAction(
  _prev: ActionState,
  form: FormData,
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  const id = text(form, "id");
  try {
    const payload = {
      name: text(form, "name"),
      slug: text(form, "slug"),
      collection: text(form, "collection"),
      price: Number(text(form, "price")),
      weight: text(form, "weight"),
      meta: text(form, "meta") || undefined,
      tag: text(form, "tag") || undefined,
      rating: text(form, "rating") ? Number(text(form, "rating")) : 4.8,
      reviews: text(form, "reviews") ? Number(text(form, "reviews")) : 0,
      image: text(form, "image"),
      imageAlt: text(form, "imageAlt"),
      short: text(form, "short"),
      descriptionHtml: text(form, "descriptionHtml"),
      description: text(form, "description"),
      notes: list(form, "notes"),
      heat: Number(text(form, "heat") || "0") as 0 | 1 | 2 | 3,
      usage: text(form, "usage"),
      ingredients: text(form, "ingredients"),
      bestseller: bool(form, "bestseller"),
      deal: bool(form, "deal"),
    };
    if (id) await updateProduct(id, payload);
    else await createProduct(payload);
    revalidatePath("/admin/products");
    revalidatePath("/");
    return { ok: true, message: id ? "Product updated." : "Product created." };
  } catch (error) {
    return toState(error);
  }
}

export async function saveCategoryAction(
  _prev: ActionState,
  form: FormData,
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  const id = text(form, "id");
  try {
    const payload = {
      title: text(form, "title"),
      slug: text(form, "slug"),
      index: text(form, "index"),
      shortTitle: text(form, "shortTitle"),
      tagline: text(form, "tagline"),
      description: text(form, "description"),
      descriptionHtml: text(form, "descriptionHtml"),
      image: text(form, "image"),
      imageAlt: text(form, "imageAlt"),
      tone: text(form, "tone") || "#E6EDD9",
    };
    if (id) await updateCategory(id, payload);
    else await createCategory(payload);
    revalidatePath("/admin/categories");
    revalidatePath("/");
    return { ok: true, message: id ? "Category updated." : "Category created." };
  } catch (error) {
    return toState(error);
  }
}

export async function saveTestimonialAction(
  _prev: ActionState,
  form: FormData,
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  const id = text(form, "id");
  try {
    const payload = {
      name: text(form, "name"),
      meta: text(form, "meta"),
      quote: text(form, "quote"),
      image: text(form, "image"),
      imageAlt: text(form, "imageAlt"),
      order: text(form, "order") ? Number(text(form, "order")) : undefined,
    };
    if (id) await updateTestimonial(id, payload);
    else await createTestimonial(payload);
    revalidatePath("/admin/testimonials");
    revalidatePath("/");
    return { ok: true, message: id ? "Testimonial updated." : "Testimonial created." };
  } catch (error) {
    return toState(error);
  }
}

export async function saveArticleAction(
  _prev: ActionState,
  form: FormData,
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  const id = text(form, "id");
  try {
    const sectionsRaw = text(form, "sectionsJson");
    const recipeRaw = text(form, "recipeJson");
    const payload = {
      title: text(form, "title"),
      slug: text(form, "slug"),
      excerpt: text(form, "excerpt"),
      category: text(form, "category"),
      lesson: text(form, "lesson") || undefined,
      date: text(form, "date"),
      readTime: Number(text(form, "readTime") || "4"),
      image: text(form, "image"),
      imageAlt: text(form, "imageAlt"),
      tags: list(form, "tags"),
      sections: sectionsRaw ? JSON.parse(sectionsRaw) : [],
      ...(recipeRaw ? { recipe: JSON.parse(recipeRaw) } : {}),
      relatedProducts: list(form, "relatedProducts"),
      visitUrl: text(form, "visitUrl"),
      videoUrl: text(form, "videoUrl"),
      publishAt: text(form, "publishAt"),
      contentHtml: text(form, "contentHtml"),
    };
    if (id) await updateArticle(id, payload);
    else await createArticle(payload);
    revalidatePath("/admin/blogs");
    revalidatePath("/journal");
    return { ok: true, message: id ? "Story updated." : "Story created." };
  } catch (error) {
    return toState(error);
  }
}

export async function saveSettingsAction(
  _prev: ActionState,
  form: FormData,
): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try {
    await updateSettings({
      name: text(form, "name"),
      tagline: text(form, "tagline"),
      since: Number(text(form, "since")),
      phoneDisplay: text(form, "phoneDisplay"),
      phoneHref: text(form, "phoneHref"),
      whatsappHref: text(form, "whatsappHref"),
      email: text(form, "email"),
      enquiryEmail: text(form, "enquiryEmail"),
      addressLines: list(form, "addressLines"),
      kitchenHours: text(form, "kitchenHours"),
      careHours: text(form, "careHours"),
      mapsHref: text(form, "mapsHref"),
    });
    revalidatePath("/admin/settings");
    revalidatePath("/");
    return { ok: true, message: "Settings saved." };
  } catch (error) {
    return toState(error);
  }
}

export async function deleteProductAction(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try { await deleteProduct(id); revalidatePath("/admin/products"); revalidatePath("/"); return { ok: true }; }
  catch (error) { return toState(error); }
}
export async function deleteCategoryAction(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try { await deleteCategory(id); revalidatePath("/admin/categories"); revalidatePath("/"); return { ok: true }; }
  catch (error) { return toState(error); }
}
export async function deleteArticleAction(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try { await deleteArticle(id); revalidatePath("/admin/blogs"); revalidatePath("/journal"); return { ok: true }; }
  catch (error) { return toState(error); }
}
export async function deleteEnquiryAction(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try { await deleteEnquiry(id); revalidatePath("/admin/enquiries"); return { ok: true }; }
  catch (error) { return toState(error); }
}
export async function updateEnquiryStatusAction(id: string, status: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try { await updateEnquiryStatus(id, status); revalidatePath("/admin/enquiries"); revalidatePath("/admin"); return { ok: true }; }
  catch (error) { return toState(error); }
}
export async function deleteOrderAction(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try {
    await deleteOrder(id);
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return toState(error);
  }
}
export async function updateOrderStatusAction(id: string, status: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try {
    await updateOrderStatus(id, status);
    revalidatePath("/admin/orders");
    revalidatePath("/admin/orders/" + id);
    revalidatePath("/admin");
    return { ok: true };
  } catch (error) {
    return toState(error);
  }
}
export async function deleteTestimonialAction(id: string): Promise<ActionState> {
  const auth = await requireAdmin();
  if (auth) return auth;
  try {
    await deleteTestimonial(id);
    revalidatePath("/admin/testimonials");
    revalidatePath("/");
    return { ok: true };
  } catch (error) {
    return toState(error);
  }
}
