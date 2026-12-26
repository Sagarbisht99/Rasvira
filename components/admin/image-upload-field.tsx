"use client";

import { showAdminToast } from "./admin-toast";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { ImageIcon, XIcon } from "./icons";
import { apiJson } from "./api";

export function ImageUploadField({
  folder,
  value,
  onChange,
  label = "Image upload",
}: {
  folder: string;
  value: string;
  onChange: (url: string) => void;
  label?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);

  async function upload(file: File) {
    setBusy(true);
    try {
      const data = await apiJson<{ upload: { url: string } }>(
        "/api/admin/upload",
        {
          method: "POST",
          body: (() => {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("folder", folder);
            return formData;
          })(),
        },
      );
      onChange(data.upload.url);
    } catch (error) {
      showAdminToast(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) await upload(file);
    event.target.value = "";
  }

  async function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) await upload(file);
  }

  return (
    <div className="admin-field full">
      <label>{label}</label>
      <div
        className={`admin-dropzone ${dragging ? "dragging" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        style={{ cursor: "pointer" }}
      >
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} style={{ display: "none" }} />
        <div className="admin-dropzone-icon"><ImageIcon size={22} /></div>
        <div className="admin-dropzone-text">
          <strong>{busy ? "Uploading…" : "Click to upload or drag & drop an image"}</strong>
          <span>JPG, PNG, WebP, AVIF, GIF · ImageKit</span>
        </div>
        <button type="button" className="admin-btn" onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }} disabled={busy}>
          {busy ? "Uploading…" : "Choose file"}
        </button>
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <input
          className="admin-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://… (or paste an uploaded URL)"
          aria-label="Image URL"
        />
        {value ? <button type="button" className="admin-btn admin-btn-ghost" onClick={() => onChange("")} aria-label="Clear image"><XIcon size={16} /></button> : null}
      </div>
      {value ? (
        <div className="admin-upload-preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Preview" className="admin-image-preview" />
        </div>
      ) : null}
    </div>
  );
}
