"use client";

import { showAdminToast } from "./admin-toast";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { AdminCategory } from "./types";
import { Modal } from "./modal";
import { Field } from "./form-fields";
import { ImageUploadField } from "./image-upload-field";
import { RichTextEditor } from "./rich-text-editor";
import { ConfirmDialog } from "./confirm-dialog";
import { saveCategoryAction, deleteCategoryAction, type ActionState } from "@/app/admin/actions";
import { EditIcon, EyeIcon, PlusIcon, SearchIcon, TrashIcon } from "./icons";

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

const EMPTY: Values = { title: "", slug: "", index: "", shortTitle: "", tagline: "", description: "", image: "", imageAlt: "", tone: "#E6EDD9" };
const initial: ActionState = { ok: false };
const PAGE_SIZE = 10;

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

export function CategoriesManager({ categories }: { categories: AdminCategory[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategory | null>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [state, setState] = useState<ActionState>(initial);
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<AdminCategory | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [slugTouched, setSlugTouched] = useState(false);
  const [descriptionHtml, setDescriptionHtml] = useState("");

  const filtered = categories.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [c.title, c.slug, c.tagline].some((v) => v.toLowerCase().includes(q));
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function openCreate() {
    setEditing(null); setValues(EMPTY); setState(initial);
    setSlugTouched(false); setDescriptionHtml(""); setOpen(true);
  }
  function openEdit(c: AdminCategory) {
    setEditing(c);
    setValues({ title: c.title, slug: c.slug, index: c.index, shortTitle: c.shortTitle, tagline: c.tagline, description: c.description, image: c.image, imageAlt: c.imageAlt, tone: c.tone });
    setState(initial); setSlugTouched(true); setDescriptionHtml(c.descriptionHtml || (c.description ? `<p>${c.description}</p>` : "")); setOpen(true);
  }
  function set<K extends keyof Values>(k: K, v: Values[K]) {
    setValues((prev) => {
      const next = { ...prev, [k]: v };
      if (k === "title" && !slugTouched) next.slug = slugify(String(v));
      return next;
    });
  }
  const err = (k: string) => state.fieldErrors?.[k];

  function submit(formData: FormData) {
    startTransition(async () => {
      const res = await saveCategoryAction(initial, formData);
      setState(res);
      if (res.ok) { setOpen(false); showAdminToast(editing ? "Category updated." : "Category created.", "success"); router.refresh(); }
    });
  }
  function onDelete(c: AdminCategory) { setConfirmDelete(c); }
  function confirmDeleteNow() {
    const c = confirmDelete; if (!c) return;
    setDeletingId(c.id);
    startTransition(async () => {
      const res = await deleteCategoryAction(c.id);
      setDeletingId(null);
      if (!res.ok) showAdminToast(res.message || "Delete failed.");
      else { setConfirmDelete(null); showAdminToast("Category deleted.", "success"); router.refresh(); }
    });
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-toolbar" style={{ marginBottom: 14 }}>
          <div className="admin-search"><SearchIcon size={15} /><input placeholder="Search categories..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} /></div>
          <div className="muted">{filtered.length} categories</div>
          <span className="spacer" />
          <button className="admin-btn admin-btn-primary" onClick={openCreate}><PlusIcon size={15} /> New category</button>
        </div>
        {pageItems.length === 0 ? <div className="admin-empty">No categories found.</div> : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Category</th><th>Index</th><th>Description</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
              <tbody>
                {pageItems.map((c) => (
                  <tr key={c.id}>
                    <td><div className="cell-title">{c.title}</div><div className="cell-sub">/{c.slug}</div></td>
                    <td>{c.index}</td>
                    <td className="muted">{c.description.slice(0, 60)}{c.description.length > 60 ? "…" : ""}</td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <span className="admin-action-group">
                        <Link className="admin-icon-btn" href={`/collections/${c.slug}`} target="_blank" rel="noreferrer" aria-label={`View ${c.title}`} title="View"><EyeIcon size={15} /></Link>
                        <button type="button" className="admin-icon-btn" onClick={() => openEdit(c)} aria-label={`Edit ${c.title}`} title="Edit"><EditIcon size={15} /></button>
                        <button type="button" className="admin-icon-btn danger" onClick={() => onDelete(c)} disabled={deletingId === c.id || pending} aria-label={`Delete ${c.title}`} title="Delete"><TrashIcon size={15} /></button>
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

      <Modal open={open} title={editing ? "Edit category" : "New category"} onClose={() => setOpen(false)}>
        <form action={submit} className="admin-form-grid">
          {state.message && !state.ok ? <div className="admin-alert">{state.message}</div> : null}
          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <input type="hidden" name="index" value={values.index} />
          <input type="hidden" name="shortTitle" value={values.shortTitle || values.title.slice(0, 20)} />
          <input type="hidden" name="imageAlt" value={values.imageAlt || values.title} />
          <input type="hidden" name="tone" value={values.tone} />
          <input type="hidden" name="image" value={values.image} />

          <Field label="Title" error={err("title")}>
            <input name="title" className="admin-input" value={values.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Whole Spices" />
          </Field>
          <Field label="Slug" error={err("slug")} hint="Auto-generates from title. You can edit if needed.">
            <input name="slug" className="admin-input" value={values.slug} onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }} placeholder="whole-spices" />
          </Field>
          <Field label="Tagline" error={err("tagline")}>
            <input name="tagline" className="admin-input" value={values.tagline} onChange={(e) => set("tagline", e.target.value)} placeholder="Short line shown on the shelf" />
          </Field>

          <ImageUploadField folder="categories" label="Category image" value={values.image} onChange={(url) => set("image", url)} />
          {err("image") ? <div className="admin-field-error" style={{ marginTop: -8 }}>{err("image")}</div> : null}

          <div className="admin-field">
            <label>Description</label>
            <RichTextEditor
              name="descriptionHtml"
              value={descriptionHtml}
              onChange={setDescriptionHtml}
              folder="categories"
              rows={6}
              placeholder="Describe this collection…"
            />
            <input type="hidden" name="description" value={stripHtml(descriptionHtml) || values.description} />
            {err("description") ? <div className="admin-field-error">{err("description")}</div> : null}
          </div>

          <div className="form-actions">
            <button className="admin-btn admin-btn-primary" disabled={pending} type="submit">{pending ? "Saving…" : (editing ? "Save changes" : "Create category")}</button>
            <button type="button" className="admin-btn" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(confirmDelete)} title="Delete category" message={confirmDelete ? `Delete "${confirmDelete.title}"? This cannot be undone.` : ""} confirmLabel="Delete" pending={deletingId === confirmDelete?.id && pending} onConfirm={confirmDeleteNow} onClose={() => setConfirmDelete(null)} />
    </>
  );
}
