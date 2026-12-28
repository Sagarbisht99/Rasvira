"use client";

import Image from "next/image";
import { showAdminToast } from "./admin-toast";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { AdminTestimonial } from "./types";
import { Modal } from "./modal";
import { Field } from "./form-fields";
import { ImageUploadField } from "./image-upload-field";
import { ConfirmDialog } from "./confirm-dialog";
import { saveTestimonialAction, deleteTestimonialAction, type ActionState } from "@/app/admin/actions";
import { EditIcon, PlusIcon, SearchIcon, TrashIcon } from "./icons";

type Values = {
  name: string;
  meta: string;
  quote: string;
  image: string;
  imageAlt: string;
  order: string;
};

const EMPTY: Values = { name: "", meta: "", quote: "", image: "", imageAlt: "", order: "" };
const initial: ActionState = { ok: false };
const PAGE_SIZE = 10;

function excerpt(quote: string) {
  const plain = quote.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return plain.length > 70 ? `${plain.slice(0, 70)}…` : plain;
}

export function TestimonialsManager({ testimonials }: { testimonials: AdminTestimonial[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminTestimonial | null>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [state, setState] = useState<ActionState>(initial);
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<AdminTestimonial | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = testimonials.filter((t) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [t.name, t.meta, t.quote].some((v) => v.toLowerCase().includes(q));
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function openCreate() {
    setEditing(null);
    setValues(EMPTY);
    setState(initial);
    setOpen(true);
  }

  function openEdit(t: AdminTestimonial) {
    setEditing(t);
    setValues({ name: t.name, meta: t.meta, quote: t.quote, image: t.image, imageAlt: t.imageAlt ?? "", order: t.order ? String(t.order) : "" });
    setState(initial);
    setOpen(true);
  }

  function set<K extends keyof Values>(k: K, v: Values[K]) {
    setValues((prev) => ({ ...prev, [k]: v }));
  }

  const err = (k: string) => state.fieldErrors?.[k];

  function submit(formData: FormData) {
    startTransition(async () => {
      const res = await saveTestimonialAction(initial, formData);
      setState(res);
      if (res.ok) {
        setOpen(false);
        showAdminToast(editing ? "Testimonial updated." : "Testimonial created.", "success");
        router.refresh();
      }
    });
  }

  function onDelete(t: AdminTestimonial) {
    setConfirmDelete(t);
  }

  function confirmDeleteNow() {
    const t = confirmDelete;
    if (!t) return;
    setDeletingId(t.id);
    startTransition(async () => {
      const res = await deleteTestimonialAction(t.id);
      setDeletingId(null);
      if (!res.ok) showAdminToast(res.message || "Delete failed.");
      else {
        setConfirmDelete(null);
        showAdminToast("Testimonial deleted.", "success");
        router.refresh();
      }
    });
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-toolbar" style={{ marginBottom: 14 }}>
          <div className="admin-search"><SearchIcon size={15} /><input placeholder="Search testimonials..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} /></div>
          <div className="muted">{filtered.length} testimonials</div>
          <span className="spacer" />
          <button className="admin-btn admin-btn-primary" onClick={openCreate}><PlusIcon size={15} /> New testimonial</button>
        </div>
        {pageItems.length === 0 ? <div className="admin-empty">No testimonials found.</div> : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Buyer</th><th>Order</th><th>Quote</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
              <tbody>
                {pageItems.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <div className="cell-title">{t.name}</div>
                      <div className="cell-sub">{t.meta}</div>
                      <Image
                        src={t.image}
                        alt={t.imageAlt || t.name}
                        width={42}
                        height={42}
                        style={{ borderRadius: "50%", objectFit: "cover", display: "block", marginTop: 8, border: "1px solid rgba(255,255,255,0.14)" }}
                      />
                    </td>
                    <td>{t.order ?? "—"}</td>
                    <td className="muted">{excerpt(t.quote)}</td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <span className="admin-action-group">
                        <button type="button" className="admin-icon-btn" onClick={() => openEdit(t)} aria-label={`Edit ${t.name}`} title="Edit"><EditIcon size={15} /></button>
                        <button type="button" className="admin-icon-btn danger" onClick={() => onDelete(t)} disabled={deletingId === t.id || pending} aria-label={`Delete ${t.name}`} title="Delete"><TrashIcon size={15} /></button>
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

      <Modal open={open} title={editing ? "Edit testimonial" : "New testimonial"} onClose={() => setOpen(false)}>
        <form action={submit} className="admin-form-grid">
          {state.message && !state.ok ? <div className="admin-alert">{state.message}</div> : null}
          {state.ok ? <div className="admin-alert ok" style={{ gridColumn: "1 / -1" }}>Testimonial saved.</div> : null}
          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <Field label="Name" error={err("name")}>
            <input name="name" className="admin-input" value={values.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Kirana distributor" />
          </Field>
          <Field label="Role / location" error={err("meta")}>
            <input name="meta" className="admin-input" value={values.meta} onChange={(e) => set("meta", e.target.value)} placeholder="e.g. Kirana distributor · Mumbai" />
          </Field>
          <Field label="Order" hint="Optional. Lower number appears first.">
            <input name="order" type="number" min={1} max={999} className="admin-input" value={values.order} onChange={(e) => set("order", e.target.value)} placeholder="Auto" />
          </Field>
          <Field label="Quote" error={err("quote")} full>
            <textarea name="quote" rows={4} className="admin-textarea" value={values.quote} onChange={(e) => set("quote", e.target.value)} placeholder="What does this buyer say about Rasvira?" />
          </Field>
          <ImageUploadField folder="testimonials" label="Buyer photo" value={values.image} onChange={(url) => set("image", url)} />
          <input type="hidden" name="image" value={values.image} />
          <input type="hidden" name="imageAlt" value={values.imageAlt} />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button type="button" className="admin-btn" onClick={() => setOpen(false)}>Cancel</button>
            <button className="admin-btn admin-btn-primary" disabled={pending} type="submit">{pending ? "Saving…" : (editing ? "Save changes" : "Create testimonial")}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(confirmDelete)} title="Delete testimonial" message={confirmDelete ? `Delete "${confirmDelete.name}"?` : ""} confirmLabel="Delete" pending={deletingId === confirmDelete?.id} onConfirm={confirmDeleteNow} onClose={() => setConfirmDelete(null)} />
    </>
  );
}
