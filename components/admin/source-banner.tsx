export function SourceBanner({ warning }: { warning?: string }) {
  if (!warning) return null;
  return (
    <div className="admin-banner" role="status">
      <div>
        <span className="admin-banner-title">
          Showing starter data (read-only)
        </span>
        <div className="muted" style={{ marginTop: 2 }}>{warning}</div>
      </div>
    </div>
  );
}
