import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/catalog-data";
import { getAdminOrder } from "@/lib/admin-data";
import { DeleteButton } from "@/components/admin/delete-button";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { SourceBanner } from "@/components/admin/source-banner";

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const result = await getAdminOrder(id);
  const order = result.order;
  if (!order) notFound();

  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}

      <div className="admin-toolbar" style={{ justifyContent: "space-between" }}>
        <Link className="admin-btn" href="/admin/orders">
          ← Back to orders
        </Link>
        <div className="admin-toolbar">
          <OrderStatusSelect id={order.id} status={order.status} width={150} />
          <DeleteButton
            resource="orders"
            id={order.id}
            label={`${order.orderNumber} (${order.name})`}
          />
        </div>
      </div>

      <div className="admin-order-grid">
        <div className="admin-card">
          <div className="admin-toolbar" style={{ marginBottom: 14 }}>
            <h3 style={{ margin: 0 }}>Order {order.orderNumber}</h3>
            <span className="badge badge-accent">COD</span>
            <span
              className={`badge ${
                order.emailStatus === "sent"
                  ? "badge-green"
                  : order.emailStatus === "failed"
                    ? "badge-red"
                    : "badge-gray"
              }`}
            >
              Mail: {order.emailStatus}
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Unit price</th>
                  <th style={{ textAlign: "right" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.productId}>
                    <td>
                      <div className="cell-title" style={{ fontWeight: 500 }}>
                        {item.name}
                      </div>
                      <div className="cell-sub">{item.weight}</div>
                    </td>
                    <td>{item.quantity}</td>
                    <td>
                      {item.price !== null ? formatPrice(item.price) : "On request"}
                    </td>
                    <td style={{ textAlign: "right" }} className="cell-title">
                      {item.lineTotal !== null
                        ? formatPrice(item.lineTotal)
                        : "On request"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            style={{
              display: "grid",
              gap: 7,
              marginTop: 16,
              paddingTop: 14,
              borderTop: "1px solid var(--a-border)",
              maxWidth: 320,
              marginLeft: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span className="muted">Items ({order.itemCount})</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
              <span className="muted">Payment method</span>
              <span>Cash on Delivery</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 15,
                fontWeight: 700,
                color: "#fff",
                paddingTop: 8,
                borderTop: "1px solid var(--a-border)",
              }}
            >
              <span>Total</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gap: 18 }}>
          <div className="admin-card">
            <h3 style={{ marginBottom: 12 }}>Customer &amp; delivery</h3>
            <div style={{ display: "grid", gap: 10, fontSize: 13 }}>
              <div>
                <div className="muted">Name</div>
                <div style={{ color: "#f2f2f2", fontWeight: 600 }}>{order.name}</div>
              </div>
              <div>
                <div className="muted">Phone</div>
                <a href={`tel:${order.phone.replace(/[^\d+]/g, "")}`} style={{ textDecoration: "underline" }}>
                  {order.phone}
                </a>
              </div>
              <div>
                <div className="muted">Email</div>
                <a href={`mailto:${order.email}`} style={{ textDecoration: "underline", overflowWrap: "anywhere" }}>
                  {order.email}
                </a>
              </div>
              <div>
                <div className="muted">Shipping address</div>
                <div style={{ color: "#e0e0e0", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                  {order.address}
                  {"\n"}
                  {order.city}, {order.state} - {order.pincode}
                </div>
              </div>
              {order.notes ? (
                <div>
                  <div className="muted">Order notes</div>
                  <div style={{ color: "#e0e0e0", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                    {order.notes}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ marginBottom: 12 }}>Record details</h3>
            <div style={{ display: "grid", gap: 10, fontSize: 13 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <span className="muted">Placed</span>
                <span>{formatDate(order.createdAt)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <span className="muted">Payment status</span>
                <span>{order.paymentStatus}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <span className="muted">Enquiry reference</span>
                <span>{order.enquiryReference ?? "—"}</span>
              </div>
              {order.enquiryReference ? (
                <Link
                  className="admin-btn"
                  href="/admin/enquiries"
                  style={{ marginTop: 4 }}
                >
                  View enquiries
                </Link>
              ) : null}
              {order.emailError ? (
                <div className="muted" style={{ overflowWrap: "anywhere" }}>
                  Mail error: {order.emailError}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
