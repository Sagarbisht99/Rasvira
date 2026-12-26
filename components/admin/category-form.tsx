"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { apiJson, ApiError } from "./api";
import { Field } from "./form-fields";
import { ImageUploadField } from "./image-upload-field";
import type { AdminCategory } from "./types";

type Values = {
  title: string;
  slug: string;
  index: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  tone: string;
};

const EMPTY: Values = {
  title: "",
  slug: "",
  index: "",
  shortTitle: "",
  tagline: "",
  description: "",
  image: "",
  imageAlt: "",
  tone: "#E6EDD9",
};

export function CategoryForm({
  mode,
  category,
}: {
  mode: "create" | "edit";
  category?: AdminCategory;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(() =>
    category
      ? {
          title: category.title,
          slug: category.slug,
          index: category.index,
          shortTitle: category.shortTitle,
          tagline: category.tagline,
          description: category.description,
          image: category.image,
          imageAlt: category.imageAlt,
          tone: category.tone,
        }
      : EMPTY,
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
      title: values.title.trim(),
      slug: values.slug.trim(),
      index: values.index.trim(),
      shortTitle: values.shortTitle.trim() || values.title.trim().slice(0, 20),
      tagline: values.tagline.trim(),
      description: values.description.trim(),
      image: values.image.trim(),
      imageAlt: values.imageAlt.trim() || values.title.trim(),
      tone: values.tone.trim() || "#E6EDD9",
    };

    setBusy(true);
    const recordId = category?.id;
    const request = mode === "create"
      ? apiJson<{ category: AdminCategory }>("/api/admin/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : apiJson<{ category: AdminCategory }>(`/api/admin/categories/${recordId}`, {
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
      <Field label="Title" error={field("title")}>
        <input
          className={`admin-input ${field("title") ? "admin-input-error" : ""}`}
          value={values.title}
          onChange={(event) => set("title", event.target.value)}
        />
      </Field>
      <Field label="Slug" hint="Leave blank to derive from the title." error={field("slug")}>
        <input
          className="admin-input"
          value={values.slug}
          onChange={(event) => set("slug", event.target.value)}
          placeholder="auto"
        />
      </Field>
      <Field label="Index" error={field("index")}>
        <input
          className="admin-input"
          value={values.index}
          onChange={(event) => set("index", event.target.value)}
          placeholder="e.g. 06"
        />
      </Field>
      <Field label="Short title" error={field("shortTitle")}>
        <input
          className="admin-input"
          value={values.shortTitle}
          onChange={(event) => set("shortTitle", event.target.value)}
        />
      </Field>
      <Field label="Tagline" error={field("tagline")}>
        <input
          className="admin-input"
          value={values.tagline}
          onChange={(event) => set("tagline", event.target.value)}
        />
      </Field>
      <Field label="Description" error={field("description")}>
        <textarea
          className="admin-textarea"
          value={values.description}
          onChange={(event) => set("description", event.target.value)}
        />
      </Field>
      <Field label="Image" error={field("image")}>
        <input
          className={`admin-input ${field("image") ? "admin-input-error" : ""}`}
          value={values.image}
          onChange={(event) => set("image", event.target.value)}
          placeholder="/images/… or https://…"
        />
      </Field>
      <Field label="Image alt" error={field("imageAlt")}>
        <input
          className="admin-input"
          value={values.imageAlt}
          onChange={(event) => set("imageAlt", event.target.value)}
        />
      </Field>
      <Field label="Tone" error={field("tone")}>
        <input
          className="admin-input"
          value={values.tone}
          onChange={(event) => set("tone", event.target.value)}
        />
      </Field>
      <div className="admin-field full">
        <ImageUploadField
          folder="categories"
          value={values.image}
          onChange={(url) => set("image", url)}
        />
      </div>
      <div className="admin-field full form-actions">
        <button className="admin-btn admin-btn-primary" disabled={busy} type="submit">
          {busy ? "Saving…" : mode === "create" ? "Create category" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
