"use client";

import { Modal } from "./modal";

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  confirmTone = "danger",
  pending = false,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  confirmTone?: "danger" | "primary";
  pending?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Modal open={open} title={title} onClose={() => { if (!pending) onClose(); }}>
      <p style={{ margin: 0, color: "#cfcfcf", fontSize: 14, lineHeight: 1.7 }}>{message}</p>
      <div className="form-actions" style={{ marginTop: 18 }}>
        <button type="button" className="admin-btn" onClick={onClose} disabled={pending}>Cancel</button>
        <button
          type="button"
          className={`admin-btn ${confirmTone === "danger" ? "admin-btn-danger" : "admin-btn-primary"}`}
          onClick={onConfirm}
          disabled={pending}
        >
          {pending ? "Please wait…" : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
