"use client";

import { showAdminToast } from "./admin-toast";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { apiJson } from "./api";

type Props = {
  name: string;
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  folder?: string;
  rows?: number;
};

const TOOLBAR: { cmd: string; label: string; title: string; arg?: string }[] = [
  { cmd: "undo", label: "↶", title: "Undo" },
  { cmd: "redo", label: "↷", title: "Redo" },
  { cmd: "bold", label: "B", title: "Bold" },
  { cmd: "italic", label: "I", title: "Italic" },
  { cmd: "underline", label: "U", title: "Underline" },
  { cmd: "strikeThrough", label: "S", title: "Strikethrough" },
  { cmd: "justifyLeft", label: "≡", title: "Align left" },
  { cmd: "justifyCenter", label: "≡", title: "Align center" },
  { cmd: "justifyRight", label: "≡", title: "Align right" },
  { cmd: "justifyFull", label: "≡", title: "Justify" },
  { cmd: "insertUnorderedList", label: "☰", title: "Bullet list" },
  { cmd: "insertOrderedList", label: "1.", title: "Numbered list" },
  { cmd: "formatBlock", label: "❝", title: "Quote", arg: "<blockquote>" },
];

export function RichTextEditor({
  name,
  value,
  onChange,
  placeholder = "Start writing your article here…",
  folder = "blogs",
  rows = 10,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value || "";
    }
    // Only initialize from initial value; subsequent edits come from the editor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function run(cmd: string, arg?: string) {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
    onChange(ref.current?.innerHTML ?? "");
  }

  function insertHtml(html: string) {
    ref.current?.focus();
    document.execCommand("insertHTML", false, html);
    onChange(ref.current?.innerHTML ?? "");
  }

  function addLink() {
    const url = window.prompt("Enter link URL (https://…)");
    if (url && /^https?:\/\//i.test(url)) {
      insertHtml(`<a href="${url.replace(/"/g, "&quot;")}" target="_blank" rel="noopener noreferrer">${url}</a>`);
    }
  }

  function addVideo() {
    const url = window.prompt("Enter YouTube video URL");
    if (url && /^https?:\/\//i.test(url)) {
      const match = /(?:v=|youtu\.be\/)([\w-]{11})/.exec(url);
      if (match) {
        insertHtml(`<iframe src="https://www.youtube.com/embed/${match[1]}" allowfullscreen style="width:100%;max-width:640px;aspect-ratio:16/9;border:0;border-radius:10px;margin:14px 0"></iframe>`);
      } else {
        insertHtml(`<a href="${url.replace(/"/g, "&quot;")}" target="_blank" rel="noopener noreferrer">${url}</a>`);
      }
    }
  }

  function addImageUrl() {
    const url = window.prompt("Enter image URL (https://… or /uploads/…)");
    if (url) insertHtml(`<img src="${url.replace(/"/g, "&quot;")}" alt="" style="max-width:100%;border-radius:10px;margin:12px 0" />`);
  }

  async function uploadAndInsert(file: File) {
    setBusy(true);
    try {
      const data = await apiJson<{ upload: { url: string } }>("/api/admin/upload", {
        method: "POST",
        body: (() => {
          const fd = new FormData();
          fd.append("file", file);
          fd.append("folder", folder);
          return fd;
        })(),
      });
      insertHtml(`<img src="${data.upload.url}" alt="" style="max-width:100%;border-radius:10px;margin:12px 0" />`);
    } catch (error) {
      showAdminToast(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file?.type.startsWith("image/")) await uploadAndInsert(file);
  }

  return (
    <div className="rte">
      <input type="hidden" name={name} value={value} />
      <div className="rte-head">
        <div className="rte-toolbar">
          {TOOLBAR.map((b) => (
            <button
              key={`${b.cmd}-${b.title}`}
              type="button"
              className="rte-tool"
              title={b.title}
              onMouseDown={(e) => { e.preventDefault(); run(b.cmd, b.arg); }}
            >
              {b.label}
            </button>
          ))}
          <span className="rte-sep" />
          <button type="button" className="rte-tool rte-tool-wide" onMouseDown={(e) => { e.preventDefault(); addLink(); }} title="Insert link">🔗</button>
          <button type="button" className="rte-tool rte-tool-wide" onMouseDown={(e) => { e.preventDefault(); addVideo(); }} title="Insert video">▶</button>
          <button type="button" className="rte-tool rte-tool-wide" onMouseDown={(e) => { e.preventDefault(); addImageUrl(); }} title="Insert image by URL">🖼</button>
        </div>
        <div className="rte-head-actions">
          <button type="button" className="admin-btn" onClick={addImageUrl}>Image URL</button>
          <button type="button" className="admin-btn" onClick={() => fileRef.current?.click()} disabled={busy}>{busy ? "Uploading…" : "Add image"}</button>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={async (e) => {
            const file = e.target.files?.[0];
            if (file) await uploadAndInsert(file);
            e.target.value = "";
          }} />
        </div>
      </div>
      <div
        ref={ref}
        className={`rte-editor ${dragging ? "dragging" : ""}`}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Content"
        data-placeholder={placeholder}
        style={{ minHeight: rows * 22 }}
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onPaste={(e) => {
          e.preventDefault();
          const text = e.clipboardData.getData("text/plain");
          document.execCommand("insertText", false, text);
          onChange(ref.current?.innerHTML ?? "");
        }}
      />
    </div>
  );
}
