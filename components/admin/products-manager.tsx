"use client";

import { showAdminToast } from "./admin-toast";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HEAT_LABELS } from "@/lib/catalog-data";
import type { AdminCategory, AdminProduct } from "./types";
import { Modal } from "./modal";
import { Field } from "./form-fields";
import { ImageUploadField } from "./image-upload-field";
import { RichTextEditor } from "./rich-text-editor";
import { ConfirmDialog } from "./confirm-dialog";
import { saveProductAction, deleteProductAction, type ActionState } from "@/app/admin/actions";
import { EditIcon, EyeIcon, PlusIcon, SearchIcon, TrashIcon } from "./icons";

type Values = { name:string;slug:string;collection:string;price:string;weight:string;meta:string;tag:string;image:string;imageAlt:string;short:string;description:string;notes:string;heat:string;usage:string;ingredients:string;bestseller:boolean;deal:boolean; };
const EMPTY: Values = { name:"", slug:"", collection:"", price:"", weight:"", meta:"", tag:"", image:"", imageAlt:"", short:"", description:"", notes:"", heat:"0", usage:"", ingredients:"", bestseller:false, deal:false };
function fromProduct(p: AdminProduct): Values { return { name:p.name, slug:p.slug, collection:p.collection, price:p.price ? String(p.price) : "", weight:p.weight, meta:p.meta??"", tag:p.tag??"", image:p.image, imageAlt:p.imageAlt, short:p.short, description:p.description, notes:(p.notes||[]).join("\n"), heat:String(p.heat), usage:p.usage, ingredients:p.ingredients, bestseller:Boolean(p.bestseller), deal:Boolean(p.deal) }; }
const initial: ActionState = { ok: false };

function plainDescriptionToHtml(value: string) {
  const text = value.trim();
  if (!text) return "";
  const escape = (input: string) =>
    input
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  return text
    .split(/\n{2,}/)
    .map((block) => `<p>${escape(block).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const PAGE_SIZE = 10;

export function ProductsManager({ products, categories }: { products: AdminProduct[]; categories: AdminCategory[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [values, setValues] = useState<Values>(EMPTY);
  const [state, setState] = useState<ActionState>(initial);
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<AdminProduct | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [slugTouched, setSlugTouched] = useState(false);
  const [descriptionHtml, setDescriptionHtml] = useState("");

  const filtered = products.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [p.name, p.slug, p.collection, p.tag ?? ""].some((v) => v.toLowerCase().includes(q));
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function openCreate() { setEditing(null); setValues(EMPTY); setState(initial); setSlugTouched(false); setDescriptionHtml(""); setOpen(true); }
  function openEdit(p: AdminProduct) { setEditing(p); setValues(fromProduct(p)); setState(initial); setSlugTouched(true); setDescriptionHtml(p.descriptionHtml || plainDescriptionToHtml(p.description)); setOpen(true); }
  function set<K extends keyof Values>(k: K, v: Values[K]) {
    setValues(prev => {
      const next = { ...prev, [k]: v };
      if (k === "name" && !slugTouched) next.slug = slugify(String(v));
      return next;
    });
  }
  const err = (k: string) => state.fieldErrors?.[k];

  function submit(formData: FormData) {
    startTransition(async () => {
      const res = await saveProductAction(initial, formData);
      setState(res);
      if (res.ok) { setOpen(false); showAdminToast(editing ? "Product updated." : "Product created.", "success"); router.refresh(); }
    });
  }

  function onDelete(p: AdminProduct) {
    setConfirmDelete(p);
  }

  function confirmDeleteNow() {
    const p = confirmDelete;
    if (!p) return;
    setDeletingId(p.id);
    startTransition(async () => {
      const res = await deleteProductAction(p.id);
      setDeletingId(null);
      if (!res.ok) showAdminToast(res.message || "Delete failed.");
      else { setConfirmDelete(null); showAdminToast("Product deleted.", "success"); router.refresh(); }
    });
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-toolbar" style={{ marginBottom: 12 }}>
          <div className="admin-search"><SearchIcon size={15} /><input placeholder="Search products..." value={query} onChange={(e)=>{ setQuery(e.target.value); setPage(1); }} /></div>
          <div className="muted">{filtered.length} products</div>
          <span className="spacer" />
          <button className="admin-btn admin-btn-primary" onClick={openCreate}><PlusIcon size={15} /> New product</button>
        </div>
        {pageItems.length === 0 ? <div className="admin-empty">No products found.</div> : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Product</th><th>Collection</th><th>Price</th><th>Heat</th><th>Flags</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
              <tbody>
                {pageItems.map((product) => (
                  <tr key={product.id}>
                    <td><div className="cell-title">{product.name}</div><div className="cell-sub">/{product.slug}</div></td>
                    <td>{product.collection}</td>
                    <td>{product.price ? `₹${product.price.toLocaleString("en-IN")}` : "On enquiry"}</td>
                    <td>{HEAT_LABELS[product.heat]}</td>
                    <td>{product.deal ? <span className="badge badge-accent">deal</span> : null} {product.bestseller ? <span className="badge badge-green">bestseller</span> : null}</td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <span className="admin-action-group">
                        <Link className="admin-icon-btn" href={`/products/${product.slug}`} target="_blank" rel="noreferrer" aria-label={`View ${product.name}`} title="View"><EyeIcon size={15} /></Link>
                        <button type="button" className="admin-icon-btn" onClick={() => openEdit(product)} aria-label={`Edit ${product.name}`} title="Edit"><EditIcon size={15} /></button>
                        <button type="button" className="admin-icon-btn danger" onClick={() => onDelete(product)} disabled={deletingId===product.id || pending} aria-label={`Delete ${product.name}`} title="Delete"><TrashIcon size={15} /></button>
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
            <span className="admin-pagination-info">Showing {(safePage-1)*PAGE_SIZE+1}–{Math.min(safePage*PAGE_SIZE, filtered.length)} of {filtered.length}</span>
            <div className="admin-pagination-controls">
              <button className="admin-page-btn" disabled={safePage===1} onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
              {Array.from({length: totalPages}, (_,i)=>i+1).slice(Math.max(0,safePage-3), Math.max(0,safePage-3)+5).map(n=>(
                <button key={n} className={`admin-page-btn ${n===safePage?"active":""}`} onClick={()=>setPage(n)}>{n}</button>
              ))}
              <button className="admin-page-btn" disabled={safePage===totalPages} onClick={()=>setPage(p=>Math.min(totalPages,p+1))}>Next</button>
            </div>
          </div>
        )}
      </div>

      <Modal open={open} title={editing ? "Edit product" : "New product"} onClose={() => setOpen(false)}>
        <form action={submit} className="admin-form-grid">
          {state.message && !state.ok ? <div className="admin-alert" style={{ gridColumn: "1 / -1" }}>{state.message}</div> : null}
          <input type="hidden" name="id" value={editing?.id ?? ""} />
          <input type="hidden" name="meta" value={values.meta} />
          <input type="hidden" name="imageAlt" value={values.imageAlt || values.name} />
          <input type="hidden" name="notes" value={values.notes} />
          <input type="hidden" name="usage" value={values.usage} />
          <input type="hidden" name="ingredients" value={values.ingredients} />
          <input type="hidden" name="image" value={values.image} />

          <div className="admin-form-section">
            <h3>Product details</h3>
            <Field label="Product name" error={err("name")}><input name="name" className="admin-input" value={values.name} onChange={e=>set("name",e.target.value)} placeholder="e.g. Garam Masala" /></Field>
            <Field label="Slug" error={err("slug")} hint="Auto-generates from name. You can edit if needed."><input name="slug" className="admin-input" value={values.slug} onChange={e=>{ setSlugTouched(true); set("slug", e.target.value); }} placeholder="garam-masala" /></Field>
            <Field label="Collection" error={err("collection")}><select name="collection" className="admin-select" value={values.collection} onChange={e=>set("collection",e.target.value)}><option value="">Select collection…</option>{categories.map(c => <option key={c.id} value={c.slug}>{c.title}</option>)}</select></Field>
            <Field label="Price (₹) *" error={err("price")}><input name="price" type="number" min="1" step="0.01" required className="admin-input" value={values.price} onChange={e=>set("price",e.target.value)} placeholder="e.g. 450" /></Field>
            <Field label="Weight" error={err("weight")}><input name="weight" className="admin-input" value={values.weight} onChange={e=>set("weight",e.target.value)} placeholder="e.g. 500 g" /></Field>
            <input type="hidden" name="tag" value={values.tag} />
            <input type="hidden" name="heat" value={values.heat} />
          </div>

          <div className="admin-form-section">
            <h3>Description</h3>
            <RichTextEditor
              name="descriptionHtml"
              value={descriptionHtml}
              onChange={setDescriptionHtml}
              folder="products"
              rows={6}
              placeholder="Describe the product…"
            />
            <input type="hidden" name="description" value={descriptionHtml.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim() || values.description || values.short || values.name} />
            <input type="hidden" name="short" value={values.short || descriptionHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160) || values.name} />
          </div>

          <ImageUploadField folder="products" label="Product image" value={values.image} onChange={(url)=>{ set("image", url); if (!values.imageAlt) set("imageAlt", values.name); }} />
          {err("image") ? <div className="admin-field-error" style={{ marginTop: -8 }}>{err("image")}</div> : null}

          <div className="admin-field"><label>Flags</label><div className="admin-check-grid">
            <label className="admin-check-row"><input type="checkbox" name="bestseller" value="true" checked={values.bestseller} onChange={e=>set("bestseller",e.target.checked)} /> Bestseller</label>
            <label className="admin-check-row"><input type="checkbox" name="deal" value="true" checked={values.deal} onChange={e=>set("deal",e.target.checked)} /> Deal of the day</label>
          </div></div>

          <div className="form-actions">
            <button className="admin-btn admin-btn-primary" disabled={pending} type="submit">{pending ? "Saving…" : (editing ? "Save changes" : "Add product")}</button>
            <button type="button" className="admin-btn" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(confirmDelete)} title="Delete product" message={confirmDelete ? `Delete "${confirmDelete.name}"? This cannot be undone.` : ""} confirmLabel="Delete" pending={deletingId===confirmDelete?.id && pending} onConfirm={confirmDeleteNow} onClose={() => setConfirmDelete(null)} />
    </>
  );
}
