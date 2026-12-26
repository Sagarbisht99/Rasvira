export function TableSkeleton({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="admin-card">
      <div className="admin-skel admin-skel-line" style={{ width: 180, height: 16, marginBottom: 16 }} />
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              {Array.from({ length: cols }).map((_, i) => (
                <th key={i}><div className="admin-skel admin-skel-line" style={{ width: 70 }} /></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }).map((_, r) => (
              <tr key={r}>
                {Array.from({ length: cols }).map((_, c) => (
                  <td key={c}><div className="admin-skel admin-skel-line" style={{ width: c === 0 ? 160 : 80 }} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CardsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="stat-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="stat-card">
          <div className="admin-skel" style={{ width: 42, height: 42, borderRadius: 10 }} />
          <div style={{ flex: 1 }}>
            <div className="admin-skel admin-skel-line" style={{ width: 60, height: 22, marginBottom: 8 }} />
            <div className="admin-skel admin-skel-line" style={{ width: 90 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="admin-card">
      <div className="admin-skel admin-skel-line" style={{ width: 180, height: 18, marginBottom: 18 }} />
      <div className="admin-form-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="admin-field">
            <div className="admin-skel admin-skel-line" style={{ width: 90, marginBottom: 6 }} />
            <div className="admin-skel admin-skel-line" style={{ height: 38 }} />
          </div>
        ))}
      </div>
    </div>
  );
}
