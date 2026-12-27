"use client";

import { showAdminToast } from "./admin-toast";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { AdminArticle, AdminCategory } from "./types";
import type { ArticleSection } from "@/lib/journal-data";
import { Modal } from "./modal";
import { Field } from "./form-fields";
import { ImageUploadField } from "./image-upload-field";
import { ConfirmDialog } from "./confirm-dialog";
import { RichTextEditor } from "./rich-text-editor";
import { saveArticleAction, deleteArticleAction, type ActionState } from "@/app/admin/actions";
import { EditIcon, EyeIcon, PlusIcon, SearchIcon, TrashIcon, XIcon } from "./icons";

type Values = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  date: string;
  publishAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  tags: string;
  visitUrl: string;
  videoUrl: string;
  relatedProducts: string;
  sections: ArticleSection[];
  recipeEnabled: boolean;
  recipeTitle: string;
  recipeMeta: string;
  recipeIngredients: string;
  recipeSteps: string;
  recipeNote: string;
};

const EMPTY: Values = {
  title: "", slug: "", excerpt: "", category: "", date: "", publishAt: "",
  readTime: "4", image: "", imageAlt: "", tags: "",
  visitUrl: "", videoUrl: "", relatedProducts: "", sections: [],
  recipeEnabled: false, recipeTitle: "", recipeMeta: "",
  recipeIngredients: "", recipeSteps: "", recipeNote: "",
};

function localDateTime(date: string) {
  if (!date) return "";
  if (date.includes("T")) return date.slice(0, 16);
  return `${date}T08:00`;
}

function fromArticle(a: AdminArticle): Values {
  return {
    title: a.title,
    slug: a.slug,
    excerpt: a.excerpt,
    category: a.category,
    date: a.date,
    publishAt: localDateTime(a.publishAt || a.date),
    readTime: String(a.readTime),
    image: a.image,
    imageAlt: a.imageAlt,
    tags: (a.tags || []).join("\n"),
    visitUrl: a.visitUrl || "",
    videoUrl: a.videoUrl || "",
    relatedProducts: (a.relatedProducts || []).join("\n"),
    sections: a.sections || [],
    recipeEnabled: Boolean(a.recipe),
    recipeTitle: a.recipe?.title ?? "",
    recipeMeta: a.recipe?.meta ?? "",
    recipeIngredients: (a.recipe?.ingredients ?? []).join("\n"),
    recipeSteps: (a.recipe?.steps ?? []).join("\n"),
    recipeNote: a.recipe?.note ?? "",
  };
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

function htmlToSections(html: string): ArticleSection[] {
  if (!html.trim()) return [];
  if (typeof document === "undefined") return [];
  const div = document.createElement("div");
  div.innerHTML = html;
  const paragraphs = Array.from(div.querySelectorAll("p"))
    .map((p) => (p.textContent || "").trim())
    .filter(Boolean);
  if (!paragraphs.length) {
    const text = (div.textContent || "").trim();
    return text ? [{ paragraphs: [text] }] : [];
  }
  return [{ paragraphs }];
}

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}


function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function sectionsToHtml(sections: ArticleSection[] = []) {
  return sections.map((section) => {
    const parts: string[] = [];
    if (section.heading) parts.push(`<h2>${escapeHtml(section.heading)}</h2>`);
    for (const para of section.paragraphs || []) {
      if (para && para.trim()) parts.push(`<p>${escapeHtml(para)}</p>`);
    }
    if (section.list && section.list.length) {
      parts.push(`<ul>${section.list.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>`);
    }
    if (section.tip) parts.push(`<p><strong>Tip:</strong> ${escapeHtml(section.tip)}</p>`);
    return parts.join("");
  }).join("");
}
const initial: ActionState = { ok: false };
const PAGE_SIZE = 8;

export function BlogsManager({ articles, categories }: { articles: AdminArticle[]; categories: AdminCategory[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminArticle | null>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [state, setState] = useState<ActionState>(initial);
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<AdminArticle | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [slugTouched, setSlugTouched] = useState(false);
  const [contentHtml, setContentHtml] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [videoPreview, setVideoPreview] = useState(false);

  const filtered = articles.filter((a) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [a.title, a.slug, a.category, a.excerpt, ...(a.tags || [])].some((v) => String(v).toLowerCase().includes(q));
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const tags = values.tags.split("\n").map((t) => t.trim()).filter(Boolean);

  function openCreate() {
    setEditing(null); setValues(EMPTY); setState(initial); setLocalError(null);
    setSlugTouched(false); setContentHtml(""); setTagInput(""); setVideoPreview(false); setOpen(true);
  }

  function openEdit(a: AdminArticle) {
    setEditing(a); setValues(fromArticle(a)); setState(initial); setLocalError(null);
    setSlugTouched(true); setContentHtml(a.contentHtml || sectionsToHtml(a.sections || [])); setTagInput(""); setVideoPreview(false); setOpen(true);
  }

  function set<K extends keyof Values>(k: K, v: Values[K]) {
    setValues((prev) => {
      const next = { ...prev, [k]: v };
      if (k === "title" && !slugTouched) next.slug = slugify(String(v));
      if (k === "publishAt") next.date = String(v).slice(0, 10);
      if (k === "date") next.publishAt = localDateTime(String(v));
      return next;
    });
  }

  function addTag(raw: string) {
    const t = raw.trim().replace(/,+$/, "");
    if (!t) return;
    if (!tags.some((x) => x.toLowerCase() === t.toLowerCase())) {
      set("tags", [...tags, t].join("\n"));
    }
    setTagInput("");
  }

  const err = (k: string) => state.fieldErrors?.[k];

  function onDelete(a: AdminArticle) { setConfirmDelete(a); }
  function confirmDeleteNow() {
    const a = confirmDelete; if (!a) return;
    setDeletingId(a.id);
    startTransition(async () => {
      const res = await deleteArticleAction(a.id);
      setDeletingId(null);
      if (!res.ok) showAdminToast(res.message || "Delete failed.");
      else { setConfirmDelete(null); showAdminToast("Blog deleted.", "success"); router.refresh(); }
    });
  }

  const sectionsPayload = JSON.stringify(contentHtml.trim() ? htmlToSections(contentHtml) : values.sections);
  const recipePayload = values.recipeEnabled ? JSON.stringify({
    title: values.recipeTitle.trim(),
    meta: values.recipeMeta.trim(),
    ingredients: values.recipeIngredients.split("\n").map((x) => x.trim()).filter(Boolean),
    steps: values.recipeSteps.split("\n").map((x) => x.trim()).filter(Boolean),
    ...(values.recipeNote.trim() ? { note: values.recipeNote.trim() } : {}),
  }) : "";

  function submit(formData: FormData) {
    if (!contentHtml.trim() && !stripHtml(sectionsPayload)) {
      setLocalError("Add at least some content to the post.");
      return;
    }
    setLocalError(null);
    startTransition(async () => {
      const res = await saveArticleAction(initial, formData);
      setState(res);
      if (res.ok) { setOpen(false); showAdminToast(editing ? "Blog updated." : "Blog created.", "success"); router.refresh(); }
      else { showAdminToast(res.message || "Could not save blog.", "error"); }
    });
  }

  const youtubeId = /^https?:\/\//i.test(values.videoUrl)
    ? /(?:v=|youtu\.be\/)([\w-]{11})/.exec(values.videoUrl)?.[1]
    : undefined;

  return (
    <>
      <div className="admin-card">
        <div className="admin-toolbar" style={{ marginBottom: 12 }}>
          <div className="admin-search"><SearchIcon size={15} /><input placeholder="Search blogs..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} /></div>
          <div className="muted">{filtered.length} stories</div>
          <span className="spacer" />
          <button className="admin-btn admin-btn-primary" onClick={openCreate}><PlusIcon size={15} /> Add Blog</button>
        </div>
        {pageItems.length === 0 ? <div className="admin-empty">No stories found.</div> : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Title</th><th>Category</th><th>Date</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
              <tbody>
                {pageItems.map((a) => (
                  <tr key={a.id}>
                    <td><div className="cell-title">{a.title}</div><div className="cell-sub">/{a.slug}</div></td>
                    <td>{a.category}</td>
                    <td>{a.date}</td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <span className="admin-action-group">
                        <Link className="admin-icon-btn" href={`/journal/${a.slug}`} target="_blank" rel="noreferrer" aria-label={`View ${a.title}`} title="View"><EyeIcon size={15} /></Link>
                        <button type="button" className="admin-icon-btn" onClick={() => openEdit(a)} aria-label={`Edit ${a.title}`} title="Edit"><EditIcon size={15} /></button>
                        <button type="button" className="admin-icon-btn danger" onClick={() => onDelete(a)} disabled={deletingId === a.id || pending} aria-label={`Delete ${a.title}`} title="Delete"><TrashIcon size={15} /></button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length > PAGE_SIZE && (
          <div className="admin-pagination">
            <span className="admin-pagination-info">Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length}</span>
            <div className="admin-pagination-controls">
              <button className="admin-page-btn" disabled={safePage === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, safePage - 3), Math.max(0, safePage - 3) + 5).map((n) => (
                <button key={n} className={`admin-page-btn ${n === safePage ? "active" : ""}`} onClick={() => setPage(n)}>{n}</button>
              ))}
              <button className="admin-page-btn" disabled={safePage === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Next</button>
            </div>
          </div>
        )}
      </div>

      <Modal open={open} title={editing ? "Edit blog post" : "Add blog post"} onClose={() => setOpen(false)} wide>
        <form action={submit} className="admin-form-grid">
          {state.message && !state.ok ? <div className="admin-alert" style={{ gridColumn: "1 / -1" }}>{state.message}</div> : null}
          {localError ? <div className="admin-alert" style={{ gridColumn: "1 / -1" }}>{localError}</div> : null}

          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <input type="hidden" name="sectionsJson" value={sectionsPayload} />
          <input type="hidden" name="recipeJson" value={recipePayload} />
          <input type="hidden" name="readTime" value={values.readTime} />
          <input type="hidden" name="date" value={values.date || values.publishAt.slice(0,10)} />
          <input type="hidden" name="imageAlt" value={values.imageAlt || values.title} />
          <input type="hidden" name="relatedProducts" value={values.relatedProducts} />
          <input type="hidden" name="image" value={values.image} />

          <div className="admin-field full admin-form-section">
            <h3>Post Details</h3>
            <Field label="Title" error={err("title")}>
              <input name="title" className="admin-input" value={values.title} onChange={(e) => set("title", e.target.value)} placeholder="Title" />
              <small className="admin-field-hint">Shows on: blog card, page heading, browser tab.</small>
            </Field>
            <Field label="Slug (If you leave it blank, it will be generated automatically)" error={err("slug")}>
              <input name="slug" className="admin-input" value={values.slug} onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }} placeholder="Slug" />
              <small className="admin-field-hint">Shows on: page address after /journal/.</small>
            </Field>
            <Field label="Summary" error={err("excerpt")}>
              <textarea name="excerpt" className="admin-textarea" rows={3} value={values.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="Short summary of the article" />
              <small className="admin-field-hint">Shows on: text under the blog heading and in search results.</small>
            </Field>
            <Field label="Category" error={err("category")}>
              <select name="category" className="admin-select" value={values.category} onChange={(e) => set("category", e.target.value)}>
                <option value="">Select category…</option>
                {categories.map((c) => <option key={c.id} value={c.title}>{c.title}</option>)}
              </select>
            </Field>
            <div className="admin-field">
              <label>Tags</label>
              <div className="admin-tag-box">
                {tags.map((t) => (
                  <span className="admin-tag" key={t}>
                    {t}
                    <button type="button" onClick={() => set("tags", tags.filter((x) => x !== t).join("\n"))} aria-label={`Remove ${t}`}><XIcon size={12} /></button>
                  </span>
                ))}
                <input
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(tagInput); }
                  }}
                  onBlur={() => addTag(tagInput)}
                  placeholder="add a tag"
                />
              </div>
              <input type="hidden" name="tags" value={values.tags} />
              <small className="admin-field-hint">Type a tag and press Enter. Shows on: tags below the article.</small>
            </div>

            <Field label="Optional Url" error={err("visitUrl")}>
              <input name="visitUrl" className="admin-input" value={values.visitUrl} onChange={(e) => set("visitUrl", e.target.value)} placeholder="Optional Url" />
              <small className="admin-field-hint">Shows on: Visit link below the article.</small>
            </Field>

            <Field label="Video URL" error={err("videoUrl")}>
              <input name="videoUrl" className="admin-input" value={values.videoUrl} onChange={(e) => { set("videoUrl", e.target.value); setVideoPreview(false); }} placeholder="https://www.youtube.com/watch?v=..." />
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <button type="button" className="admin-btn" onClick={() => setVideoPreview((v) => !v)}>▶ Preview video</button>
              </div>
              {videoPreview && youtubeId ? (
                <iframe src={`https://www.youtube.com/embed/${youtubeId}`} title="Video preview" allowFullScreen style={{ width: "100%", maxWidth: 480, aspectRatio: "16/9", border: "1px solid #2a2a2a", borderRadius: 10, marginTop: 8 }} />
              ) : null}
              <small className="admin-field-hint">Shows on: video inside the article.</small>
            </Field>

            <ImageUploadField folder="blogs" label="Blog Image" value={values.image} onChange={(url) => set("image", url)} />
            <small className="admin-field-hint" style={{ marginTop: -8 }}>Shows on: main photo on the blog page and on blog cards.</small>

            <Field label="Publish date & time" error={err("date")}>
              <input name="publishAt" type="datetime-local" className="admin-input" value={values.publishAt} onChange={(e) => set("publishAt", e.target.value)} />
              <small className="admin-field-hint">Shows on: date on blog cards and on the blog page.</small>
            </Field>
          </div>

          <div className="admin-field full admin-form-section">
            <div className="admin-content-head">
              <h3>Content</h3>
            </div>
            <RichTextEditor
              name="contentHtml"
              value={contentHtml}
              onChange={setContentHtml}
              folder="blogs"
              rows={12}
            />
            <small className="admin-field-hint">Shows on: full article text below the photo. Drag an image here to insert it.</small>
          </div>

          <div className="admin-field full">
            <label className="admin-check-row"><input type="checkbox" checked={values.recipeEnabled} onChange={(e) => set("recipeEnabled", e.target.checked)} /> Include a recipe</label>
            {values.recipeEnabled && (
              <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
                <Field label="Recipe title"><input className="admin-input" value={values.recipeTitle} onChange={(e) => set("recipeTitle", e.target.value)} /></Field>
                <Field label="Recipe meta"><input className="admin-input" value={values.recipeMeta} onChange={(e) => set("recipeMeta", e.target.value)} placeholder="Serves 4 · 30 minutes" /></Field>
                <Field label="Ingredients" hint="One per line."><textarea className="admin-textarea" value={values.recipeIngredients} onChange={(e) => set("recipeIngredients", e.target.value)} /></Field>
                <Field label="Steps" hint="One per line."><textarea className="admin-textarea" value={values.recipeSteps} onChange={(e) => set("recipeSteps", e.target.value)} /></Field>
                <Field label="Note"><input className="admin-input" value={values.recipeNote} onChange={(e) => set("recipeNote", e.target.value)} /></Field>
              </div>
            )}
          </div>

          <div className="form-actions">
            <button className="admin-btn admin-btn-primary" disabled={pending} type="submit">{pending ? "Saving…" : (editing ? "Save changes" : "Add Blog Post")}</button>
            <button type="button" className="admin-btn" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(confirmDelete)} title="Delete story" message={confirmDelete ? `Delete "${confirmDelete.title}"? This cannot be undone.` : ""} confirmLabel="Delete" pending={deletingId === confirmDelete?.id && pending} onConfirm={confirmDeleteNow} onClose={() => setConfirmDelete(null)} />
    </>
  );
}
