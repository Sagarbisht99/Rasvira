import type { AdminStats } from "./types";

export function DashboardCharts({ stats }: { stats: AdminStats }) {
  const bars = [
    { label: "Enquiries", value: stats.enquiries, color: "#f97316" },
    { label: "Products", value: stats.products, color: "#fb923c" },
    { label: "Categories", value: stats.categories, color: "#fdba74" },
    { label: "Blogs", value: stats.blogs, color: "#fed7aa" },
  ];
  const max = Math.max(1, ...bars.map((b) => b.value));
  const total = stats.enquiries + stats.products + stats.categories + stats.blogs;
  const palette = ["#f97316", "#fb923c", "#fdba74", "#a3a3a3"];

  // simple donut using conic-gradient
  let acc = 0;
  const segments = bars.map((b, i) => {
    const pct = total ? (b.value / total) * 100 : 25;
    const start = acc;
    acc += pct;
    return { ...b, start, end: acc, color: palette[i] || "#666" };
  });
  const gradient = segments.map((s) => `${s.color} ${s.start}% ${s.end}%`).join(", ");

  return (
    <div className="admin-chart-grid">
      <div className="admin-chart">
        <h3>Overview</h3>
        <span className="card-sub">Store content at a glance</span>
        <div className="admin-bars">
          {bars.map((b) => (
            <div key={b.label} className="admin-bar-col">
              <div className="admin-bar-value">{b.value}</div>
              <div className="admin-bar-wrap">
                <div className="admin-bar" style={{ height: `${Math.max(6, (b.value / max) * 100)}%` }} />
              </div>
              <div className="admin-bar-label">{b.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="admin-chart">
        <h3>Distribution</h3>
        <span className="card-sub">Content mix</span>
        <div className="admin-donut-wrap">
          <div style={{ width: 150, height: 150, borderRadius: "50%", background: `conic-gradient(${gradient || "#333 0 100%"})`, position: "relative" }}>
            <div style={{ position:"absolute", inset: 22, borderRadius:"50%", background:"#141414", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column" }}>
              <strong style={{ color:"#fff", fontSize:22, lineHeight:1 }}>{total}</strong>
              <span style={{ color:"#8a8a8a", fontSize:11 }}>Total</span>
            </div>
          </div>
        </div>
        <div className="admin-legend">
          {segments.map((s) => (
            <div key={s.label} className="admin-legend-row">
              <span className="admin-legend-left"><span className="admin-legend-dot" style={{ background: s.color }} />{s.label}</span>
              <span className="admin-legend-val">{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
