import type { ReactNode } from "react";

export function Field({
  label,
  error,
  hint,
  children,
  full,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`admin-field ${full ? "full" : ""}`}>
      <label>{label}</label>
      {children}
      {hint ? <span className="muted" style={{ fontSize: 11 }}>{hint}</span> : null}
      {error ? <span className="admin-field-error">{error}</span> : null}
    </div>
  );
}
