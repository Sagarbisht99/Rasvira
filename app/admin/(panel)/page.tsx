import { connection } from "next/server";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import { getAdminStats } from "@/lib/admin-data";
import { SourceBanner } from "@/components/admin/source-banner";
import {
  BlogsIcon,
  CategoriesIcon,
  EnquiriesIcon,
  ExternalIcon,
  OrdersIcon,
  PlusIcon,
  ProductsIcon,
} from "@/components/admin/icons";
import { DashboardCharts } from "@/components/admin/dashboard-charts";

export default async function DashboardPage() {
  await connection();
  await getAdminSession();

  const stats = await getAdminStats();

  const cards = [
    {
      label: "Total Enquiries",
      value: stats.enquiries,
      note: "All time messages",
      icon: <EnquiriesIcon size={22} />,
      tone: "orange",
      href: "/admin/enquiries",
    },
    {
      label: "New Enquiries",
      value: stats.newEnquiries,
      note: stats.newEnquiries > 0 ? "Needs your attention" : "All caught up",
      icon: <EnquiriesIcon size={22} />,
      tone: "green",
      href: "/admin/enquiries",
    },
    {
      label: "Products",
      value: stats.products,
      note: "Live in catalogue",
      icon: <ProductsIcon size={22} />,
      tone: "blue",
      href: "/admin/products",
    },
    {
      label: "Categories",
      value: stats.categories,
      note: "Active shelves",
      icon: <CategoriesIcon size={22} />,
      tone: "gold",
      href: "/admin/categories",
    },
    {
      label: "Blogs",
      value: stats.blogs,
      note: "Published stories",
      icon: <BlogsIcon size={22} />,
      tone: "rose",
      href: "/admin/blogs",
    },
  ] as const;

  return (
    <>
      {stats.source === "fallback" && <SourceBanner warning={stats.warning} />}

      <div className="stat-grid stat-grid-5">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className={`stat-card stat-card-${card.tone}`}>
            <div className="stat-card-top">
              <span className="stat-icon">{card.icon}</span>
              <span className="stat-pill">{card.note}</span>
            </div>
            <div className="stat-value">{card.value}</div>
            <div className="stat-label">{card.label}</div>
          </Link>
        ))}
      </div>

      <DashboardCharts stats={stats} />

      <div className="admin-card">
        <h3>Recent enquiries</h3>
        <div className="card-sub" style={{ marginBottom: 12 }}>
          Latest visitor messages.
        </div>
        {stats.recentEnquiries.length === 0 ? (
          <div className="admin-empty">No enquiries yet.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Name</th>
                  <th>Topic</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentEnquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td className="cell-title">{enquiry.reference}</td>
                    <td>{enquiry.name}</td>
                    <td>{enquiry.topic ?? enquiry.spice}</td>
                    <td>
                      <span className={`badge ${enquiry.status === "new" ? "badge-accent" : ""}`}>
                        {enquiry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="admin-card">
        <h3>Frontend live</h3>
        <div className="card-sub" style={{ marginBottom: 12 }}>
          {stats.site.name} · {stats.site.tagline}
        </div>
        <div className="form-actions" style={{ flexWrap: "wrap" }}>
          <Link className="admin-btn" href="/" target="_blank" rel="noopener noreferrer"><ExternalIcon size={14}/> Home</Link>
          <Link className="admin-btn" href="/collections/shop-all" target="_blank" rel="noopener noreferrer"><ExternalIcon size={14}/> Shop all</Link>
          <Link className="admin-btn" href="/journal" target="_blank" rel="noopener noreferrer"><ExternalIcon size={14}/> Journal</Link>
          <Link className="admin-btn" href="/contact" target="_blank" rel="noopener noreferrer"><ExternalIcon size={14}/> Contact</Link>
          <Link className="admin-btn" href="/sitemap" target="_blank" rel="noopener noreferrer"><ExternalIcon size={14}/> Sitemap</Link>
        </div>
      </div>

      <div className="admin-card">
        <h3>Quick actions</h3>
        <div className="form-actions" style={{ marginTop: 12, flexWrap: "wrap" }}>
          <Link className="admin-btn" href="/admin/products"><PlusIcon size={14}/> New product</Link>
          <Link className="admin-btn" href="/admin/categories"><PlusIcon size={14}/> New category</Link>
          <Link className="admin-btn" href="/admin/blogs"><PlusIcon size={14}/> New blog</Link>
          <Link className="admin-btn" href="/admin/orders"><OrdersIcon size={14}/> View orders</Link>
          <Link className="admin-btn" href="/admin/enquiries"><EnquiriesIcon size={14}/> View enquiries</Link>
        </div>
      </div>
    </>
  );
}
