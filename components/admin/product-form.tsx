"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { apiJson, ApiError } from "./api";
import { Field } from "./form-fields";
import { ImageUploadField } from "./image-upload-field";
import type { AdminCategory, AdminProduct } from "./types";

type Values = {
  name: string;
  slug: string;
  collection: string;
  price: string;
  mrp: string;
  weight: string;
  meta: string;
  tag: string;
  rating: string;
  reviews: string;
  image: string;
  imageAlt: string;
  short: string;
  description: string;
  notes: string;
  heat: string;
  usage: string;
  ingredients: string;
  bestseller: boolean;
  deal: boolean;
};

const HEAT_OPTIONS = [
  { value: "0", label: "No heat · pure aroma" },
  { value: "1", label: "Gentle warmth" },
  { value: "2", label: "Medium heat" },
  { value: "3", label: "Bold heat" },
];

const EMPTY: Values = {
  name: "",
  slug: "",
  collection: "",
  price: "",
  mrp: "",
  weight: "",
  meta: "",
  tag: "",
  rating: "4.8",
  reviews: "0",
  image: "",
  imageAlt: "",
  short: "",
  description: "",
  notes: "",
  heat: "0",
  usage: "",
  ingredients: "",
  bestseller: false,
  deal: false,
};

function fromProduct(product: AdminProduct): Values {
  return {
    name: product.name,
    slug: product.slug,
    collection: product.collection,
    price: String(product.price),
    mrp: product.mrp ? String(product.mrp) : "",
    weight: product.weight,
    meta: product.meta ?? "",
    tag: product.tag ?? "",
    rating: String(product.rating),
    reviews: String(product.reviews),
    image: product.image,
    imageAlt: product.imageAlt,
    short: product.short,
    description: product.description,
    notes: product.notes.join("\n"),
    heat: String(product.heat),
    usage: product.usage,
    ingredients: product.ingredients,
    bestseller: Boolean(product.bestseller),
    deal: Boolean(product.deal),
  };
}

export function ProductForm({
  mode,
  product,
  categories,
}: {
  mode: "create" | "edit";
  product?: AdminProduct;
  categories: AdminCategory[];
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(() =>
    product ? fromProduct(product) : EMPTY,
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const payload = {
      name: values.name.trim(),
      slug: values.slug.trim(),
      collection: values.collection,
      price: Number(values.price),
      mrp: values.mrp.trim() ? Number(values.mrp) : undefined,
      weight: values.weight.trim(),
      meta: values.meta.trim() || undefined,
      tag: values.tag.trim() || undefined,
      rating: Number(values.rating),
      reviews: Number(values.reviews),
      image: values.image.trim(),
      imageAlt: values.imageAlt.trim() || values.name.trim(),
      short: values.short.trim(),
      description: values.description.trim(),
      notes: values.notes.split("\n").map((item) => item.trim()).filter(Boolean),
      heat: Number(values.heat) as 0 | 1 | 2 | 3,
      usage: values.usage.trim(),
      ingredients: values.ingredients.trim(),
      bestseller: values.bestseller,
      deal: values.deal,
    };

    if (!payload.name || !payload.collection || !payload.image || !(payload.price > 0)) {
      setFieldErrors({
        name: "Name is required.",
        collection: "Pick a shelf.",
        price: "Enter a price greater than 0.",
        image: "Add a product image.",
      });
      return;
    }

    setBusy(true);
    const recordId = product?.id;
    const request = mode === "create"
      ? apiJson<{ product: AdminProduct }>("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : apiJson<{ product: AdminProduct }>(`/api/admin/products/${recordId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

    request
      .then(async () => {
        router.refresh();
      })
      .catch((error: unknown) => {
        if (error instanceof ApiError) {
          setFormError(error.message);
          setFieldErrors(error.fieldErrors ?? {});
        } else {
          setFormError(error instanceof Error ? error.message : "Save failed.");
        }
      })
      .finally(() => setBusy(false));
  }

  const field = (key: keyof Values) => fieldErrors[key];

  return (
    <form className="admin-form-grid" onSubmit={handleSubmit}>
      {formError ? <div className="admin-alert">{formError}</div> : null}
      <Field label="Name" error={field("name")}>
        <input
          className={`admin-input ${field("name") ? "admin-input-error" : ""}`}
          value={values.name}
          onChange={(event) => set("name", event.target.value)}
          placeholder="e.g. Kashmiri chilli powder"
        />
      </Field>
      <Field label="Slug" hint="Leave blank to derive from the name." error={field("slug")}>
        <input
          className="admin-input"
          value={values.slug}
          onChange={(event) => set("slug", event.target.value)}
          placeholder="auto"
        />
      </Field>
      <Field label="Collection" error={field("collection")}>
        <select
          className={`admin-select ${field("collection") ? "admin-select-error" : ""}`}
          value={values.collection}
          onChange={(event) => set("collection", event.target.value)}
        >
          <option value="">Select a shelf…</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.title}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Price (₹)" error={field("price")}>
        <input
          className={`admin-input ${field("price") ? "admin-input-error" : ""}`}
          type="number"
          min="0"
          step="0.01"
          value={values.price}
          onChange={(event) => set("price", event.target.value)}
        />
      </Field>
      <Field label="MRP (₹, optional)" error={field("mrp")}>
        <input
          className="admin-input"
          type="number"
          min="0"
          step="0.01"
          value={values.mrp}
          onChange={(event) => set("mrp", event.target.value)}
        />
      </Field>
      <Field label="Weight" error={field("weight")}>
        <input
          className="admin-input"
          value={values.weight}
          onChange={(event) => set("weight", event.target.value)}
          placeholder="e.g. 500 g"
        />
      </Field>
      <Field label="Meta" error={field("meta")}>
        <input
          className="admin-input"
          value={values.meta}
          onChange={(event) => set("meta", event.target.value)}
        />
      </Field>
      <Field label="Tag" error={field("tag")}>
        <input
          className="admin-input"
          value={values.tag}
          onChange={(event) => set("tag", event.target.value)}
        />
      </Field>
      <Field label="Rating (0–5)">
        <input
          className="admin-input"
          type="number"
          min="0"
          max="5"
          step="0.1"
          value={values.rating}
          onChange={(event) => set("rating", event.target.value)}
        />
      </Field>
      <Field label="Reviews">
        <input
          className="admin-input"
          type="number"
          min="0"
          step="1"
          value={values.reviews}
          onChange={(event) => set("reviews", event.target.value)}
        />
      </Field>
      <Field label="Image" error={field("image")}>
        <input
          className={`admin-input ${field("image") ? "admin-input-error" : ""}`}
          value={values.image}
          onChange={(event) => set("image", event.target.value)}
          placeholder="/uploads/products/x.png or https://…"
        />
      </Field>
      <Field label="Image alt" error={field("imageAlt")}>
        <input
          className="admin-input"
          value={values.imageAlt}
          onChange={(event) => set("imageAlt", event.target.value)}
        />
      </Field>
      <Field label="Short" error={field("short")}>
        <textarea
          className="admin-textarea"
          value={values.short}
          onChange={(event) => set("short", event.target.value)}
        />
      </Field>
      <Field label="Description" error={field("description")}>
        <textarea
          className="admin-textarea"
          value={values.description}
          onChange={(event) => set("description", event.target.value)}
        />
      </Field>
      <Field label="Notes" hint="One note per line.">
        <textarea
          className="admin-textarea"
          value={values.notes}
          onChange={(event) => set("notes", event.target.value)}
        />
      </Field>
      <Field label="Heat">
        <select
          className="admin-select"
          value={values.heat}
          onChange={(event) => set("heat", event.target.value)}
        >
          {HEAT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Usage" error={field("usage")}>
        <textarea
          className="admin-textarea"
          value={values.usage}
          onChange={(event) => set("usage", event.target.value)}
        />
      </Field>
      <Field label="Ingredients" error={field("ingredients")}>
        <textarea
          className="admin-textarea"
          value={values.ingredients}
          onChange={(event) => set("ingredients", event.target.value)}
        />
      </Field>
      <div className="admin-field full">
        <span className="admin-check-row">
          <input
            id="product-bestseller"
            type="checkbox"
            checked={values.bestseller}
            onChange={(event) => set("bestseller", event.target.checked)}
          />
          Bestseller
        </span>
        <span className="admin-check-row" style={{ marginTop: 6 }}>
          <input
            id="product-deal"
            type="checkbox"
            checked={values.deal}
            onChange={(event) => set("deal", event.target.checked)}
          />
          Deal (only one product can be a deal)
        </span>
      </div>
      <div className="admin-field full">
        <ImageUploadField
          folder="products"
          value={values.image}
          onChange={(url) => set("image", url)}
        />
      </div>
      <div className="admin-field full form-actions">
        <button className="admin-btn admin-btn-primary" disabled={busy} type="submit">
          {busy ? "Saving…" : mode === "create" ? "Create product" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
