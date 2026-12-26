"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { apiJson, ApiError } from "./api";
import { Field } from "./form-fields";
import type { ArticleSection } from "@/lib/journal-data";
import type { AdminArticle, AdminCategory } from "./types";

type SectionDraft = {
  heading: string;
  paragraphs: string;
  list: string;
  tip: string;
};

type RecipeDraft = {
  title: string;
  meta: string;
  ingredients: string;
  steps: string;
  note: string;
};

type Values = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  lesson: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  tags: string;
  relatedProducts: string;
  sections: SectionDraft[];
  recipeEnabled: boolean;
  recipe: RecipeDraft;
};

const EMPTY_SECTION: SectionDraft = { heading: "", paragraphs: "", list: "", tip: "" };

const EMPTY_RECIPE: RecipeDraft = { title: "", meta: "", ingredients: "", steps: "", note: "" };

const EMPTY: Values = {
  title: "",
  slug: "",
  excerpt: "",
  category: "",
  lesson: "",
  date: "",
  readTime: "4",
  image: "",
  imageAlt: "",
  tags: "",
  relatedProducts: "",
  sections: [EMPTY_SECTION],
  recipeEnabled: false,
  recipe: EMPTY_RECIPE,
};

export function ArticleForm({
  mode,
  article,
  categories,
}: {
  mode: "create" | "edit";
  article?: AdminArticle;
  categories: AdminCategory[];
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(() => {
    if (article) {
      return {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        category: article.category,
        lesson: article.lesson ?? "",
        date: article.date,
        readTime: String(article.readTime),
        image: article.image,
        imageAlt: article.imageAlt,
        tags: article.tags.join("\n"),
        relatedProducts: article.relatedProducts.join("\n"),
        sections: article.sections.map((section) => ({
          heading: section.heading ?? "",
          paragraphs: section.paragraphs.join("\n\n"),
          list: section.list?.join("\n") ?? "",
          tip: section.tip ?? "",
        })),
        recipeEnabled: Boolean(article.recipe),
        recipe: article.recipe
          ? {
              title: article.recipe.title,
              meta: article.recipe.meta,
              ingredients: article.recipe.ingredients.join("\n"),
              steps: article.recipe.steps.join("\n"),
              note: article.recipe.note ?? "",
            }
          : EMPTY_RECIPE,
      };
    }
    return EMPTY;
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function patchSection(index: number, patch: Partial<SectionDraft>) {
    setValues((previous) => ({
      ...previous,
      sections: previous.sections.map((section, i) =>
        i === index ? { ...section, ...patch } : section,
      ),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const sections: ArticleSection[] = [];
    for (const draft of values.sections) {
      const paragraphs = draft.paragraphs
        .split(/\n\s*\n/)
        .map((item) => item.trim())
        .filter(Boolean);
      const list = draft.list
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);
      if (paragraphs.length === 0 && list.length === 0) continue;
      const section: ArticleSection = { paragraphs };
      if (draft.heading.trim()) section.heading = draft.heading.trim();
      if (list.length > 0) section.list = list;
      if (draft.tip.trim()) section.tip = draft.tip.trim();
      sections.push(section);
    }

    const recipe = values.recipeEnabled
      ? {
          title: values.recipe.title.trim(),
          meta: values.recipe.meta.trim(),
          ingredients: values.recipe.ingredients
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          steps: values.recipe.steps
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          ...(values.recipe.note.trim() ? { note: values.recipe.note.trim() } : {}),
        }
      : undefined;

    if (sections.length === 0) {
      setFieldErrors({ sections: "Add at least one story section." });
      return;
    }

    const payload = {
      title: values.title.trim(),
      slug: values.slug.trim(),
      excerpt: values.excerpt.trim(),
      category: values.category,
      lesson: values.lesson.trim() || undefined,
      date: values.date,
      readTime: Number(values.readTime),
      image: values.image.trim(),
      imageAlt: values.imageAlt.trim() || values.title.trim(),
      tags: values.tags.split("\n").map((item) => item.trim()).filter(Boolean),
      sections,
      ...(recipe ? { recipe } : {}),
      relatedProducts: values.relatedProducts
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    setBusy(true);
    const recordId = article?.id;
    const request = mode === "create"
      ? apiJson<{ article: AdminArticle }>("/api/admin/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      : apiJson<{ article: AdminArticle }>(`/api/admin/blogs/${recordId}`, {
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

  const field = (key: string) => fieldErrors[key];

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
      <Field label="Excerpt" error={field("excerpt")}>
        <textarea
          className="admin-textarea"
          value={values.excerpt}
          onChange={(event) => set("excerpt", event.target.value)}
        />
      </Field>
      <Field label="Category" error={field("category")}>
        <select
          className={`admin-select ${field("category") ? "admin-select-error" : ""}`}
          value={values.category}
          onChange={(event) => set("category", event.target.value)}
        >
          <option value="">Select a category…</option>
          {categories.map((category) => (
            <option key={category.id} value={category.title}>
              {category.title}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Lesson" hint="Optional, e.g. Lesson 01.">
        <input
          className="admin-input"
          value={values.lesson}
          onChange={(event) => set("lesson", event.target.value)}
        />
      </Field>
      <Field label="Date" error={field("date")}>
        <input
          className="admin-input"
          type="date"
          value={values.date}
          onChange={(event) => set("date", event.target.value)}
        />
      </Field>
      <Field label="Read time (min)" error={field("readTime")}>
        <input
          className="admin-input"
          type="number"
          min="1"
          max="120"
          value={values.readTime}
          onChange={(event) => set("readTime", event.target.value)}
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
      <Field label="Tags" hint="One tag per line.">
        <textarea
          className="admin-textarea"
          value={values.tags}
          onChange={(event) => set("tags", event.target.value)}
        />
      </Field>
      <Field label="Related products" hint="One slug per line.">
        <textarea
          className="admin-textarea"
          value={values.relatedProducts}
          onChange={(event) => set("relatedProducts", event.target.value)}
        />
      </Field>
      <div className="admin-field full">
        <span className="admin-section-title">Sections</span>
        {values.sections.map((section, index) => (
          <div key={index} className="admin-row-item" style={{ marginTop: 10 }}>
            <div className="admin-row-item-head">
              <span className="admin-section-title">Section {index + 1}</span>
              <button
                type="button"
                className="admin-btn admin-btn-ghost"
                style={{ padding: "4px 10px" }}
                onClick={() =>
                  set("sections", values.sections.filter((_, i) => i !== index))
                }
              >
                Remove
              </button>
            </div>
            <Field label="Heading (optional)">
              <input
                className="admin-input"
                value={section.heading}
                onChange={(event) => patchSection(index, { heading: event.target.value })}
              />
            </Field>
            <Field label="Paragraphs" hint="Separate paragraphs with a blank line.">
              <textarea
                className="admin-textarea"
                value={section.paragraphs}
                onChange={(event) => patchSection(index, { paragraphs: event.target.value })}
              />
            </Field>
            <Field label="List items" hint="One item per line.">
              <textarea
                className="admin-textarea"
                value={section.list}
                onChange={(event) => patchSection(index, { list: event.target.value })}
              />
            </Field>
            <Field label="Tip (optional)">
              <input
                className="admin-input"
                value={section.tip}
                onChange={(event) => patchSection(index, { tip: event.target.value })}
              />
            </Field>
          </div>
        ))}
        <div className="form-actions">
          <button
            type="button"
            className="admin-btn"
            onClick={() => set("sections", [...values.sections, EMPTY_SECTION])}
          >
            Add section
          </button>
        </div>
        {field("sections") ? (
          <span className="admin-field-error" style={{ marginTop: 4 }}>{field("sections")}</span>
        ) : null}
      </div>
      <div className="admin-field full">
        <span className="admin-check-row">
          <input
            id="article-recipe"
            type="checkbox"
            checked={values.recipeEnabled}
            onChange={(event) => set("recipeEnabled", event.target.checked)}
          />
          Include a recipe
        </span>
        {values.recipeEnabled ? (
          <>
            <div style={{ display: "grid", gap: 14, marginTop: 12 }}>
              <Field label="Recipe title" error={field("recipe.title")}>
                <input
                  className="admin-input"
                  value={values.recipe.title}
                  onChange={(event) =>
                    set("recipe", { ...values.recipe, title: event.target.value })
                  }
                />
              </Field>
              <Field label="Recipe meta" error={field("recipe.meta")}>
                <input
                  className="admin-input"
                  value={values.recipe.meta}
                  onChange={(event) =>
                    set("recipe", { ...values.recipe, meta: event.target.value })
                  }
                  placeholder="e.g. Serves 4 · 30 minutes"
                />
              </Field>
              <Field label="Ingredients" error={field("recipe.ingredients")}>
                <textarea
                  className="admin-textarea"
                  value={values.recipe.ingredients}
                  onChange={(event) =>
                    set("recipe", { ...values.recipe, ingredients: event.target.value })
                  }
                />
              </Field>
              <Field label="Steps" error={field("recipe.steps")}>
                <textarea
                  className="admin-textarea"
                  value={values.recipe.steps}
                  onChange={(event) =>
                    set("recipe", { ...values.recipe, steps: event.target.value })
                  }
                />
              </Field>
              <Field label="Recipe note" hint="Optional.">
                <input
                  className="admin-input"
                  value={values.recipe.note}
                  onChange={(event) =>
                    set("recipe", { ...values.recipe, note: event.target.value })
                  }
                />
              </Field>
            </div>
            {(field("recipe.title") || field("recipe.meta") || field("recipe.ingredients") || field("recipe.steps")) ? (
              <div className="admin-field-error" style={{ marginTop: 4 }}>
                {(field("recipe.title") || field("recipe.meta") || field("recipe.ingredients") || field("recipe.steps"))}
              </div>
            ) : null}
          </>
        ) : null}
      </div>
      <div className="admin-field full form-actions">
        <button className="admin-btn admin-btn-primary" disabled={busy} type="submit">
          {busy ? "Saving…" : mode === "create" ? "Create story" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
