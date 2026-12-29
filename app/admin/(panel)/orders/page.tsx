import { connection } from "next/server";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog-data";
import { listAdminOrders } from "@/lib/admin-data";
import { DeleteButton } from "@/components/admin/delete-button";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { SourceBanner } from "@/components/admin/source-banner";
import { EyeIcon } from "@/components/admin/icons";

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

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const result = await listAdminOrders({ status: params.status });

  const statusHref = (status?: string) => {
    const query = status ? `?status=${status}` : "";
    return `/admin/orders${query}`;
  };

  const filters: { label: string; value?: string }[] = [
    { label: "All" },
    { label: "New", value: "new" },
    { label: "Confirmed", value: "confirmed" },
    { label: "Packed", value: "packed" },
    { label: "Shipped", value: "shipped" },
    { label: "Delivered", value: "delivered" },
    { label: "Cancelled", value: "cancelled" },
  ];

  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <div className="admin-card">
        <div className="admin-toolbar" style={{ marginBottom: 12 }}>
          <div className="muted">
            Counts: {result.counts.total} total · {result.counts.new} new ·{" "}
            {result.counts.confirmed} confirmed · {result.counts.packed} packed ·{" "}
            {result.counts.shipped} shipped · {result.counts.delivered} delivered ·{" "}
            {result.counts.cancelled} cancelled
          </div>
        </div>
        <div className="admin-toolbar" style={{ marginBottom: 14 }}>
          {filters.map((filter) => (
            <Link
              key={filter.label}
              className={`admin-btn ${
                (params.status ?? undefined) === filter.value ? "admin-btn-primary" : ""
              }`}
              href={statusHref(filter.value)}
            >
              {filter.label}
            </Link>
          ))}
        </div>
        {result.orders.length === 0 ? (
          <div className="admin-empty">No orders found.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Mail status</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {result.orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="cell-title"
                        style={{ textDecoration: "underline", textUnderlineOffset: 2 }}
                      >
                        {order.orderNumber}
                      </Link>
                      <div className="cell-sub">{formatDate(order.createdAt)}</div>
                    </td>
                    <td>
                      <div className="cell-title" style={{ fontWeight: 500 }}>
                        {order.name}
                      </div>
                      <div className="cell-sub">{order.phone}</div>
                      <div className="cell-sub">{order.email}</div>
                    </td>
                    <td>
                      <div>
                        {order.itemCount} {order.itemCount === 1 ? "pack" : "packs"}
                      </div>
                      <div className="cell-sub">
                        {order.items[0]?.name}
                        {order.items.length > 1 ? ` +${order.items.length - 1} more` : ""}
                      </div>
                    </td>
                    <td className="cell-title">{formatPrice(order.total)}</td>
                    <td>
                      <span className="badge">COD</span>
                    </td>
                    <td>
                      <OrderStatusSelect id={order.id} status={order.status} />
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          order.emailStatus === "sent"
                            ? "badge-green"
                            : order.emailStatus === "failed"
                              ? "badge-red"
                              : "badge-gray"
                        }`}
                      >
                        {order.emailStatus}
                      </span>
                    </td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <span className="admin-action-group">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="admin-icon-btn"
                          aria-label={`View order ${order.orderNumber}`}
                          title="View order"
                        >
                          <EyeIcon size={15} />
                        </Link>
                        <DeleteButton
                          resource="orders"
                          id={order.id}
                          label={`${order.orderNumber} (${order.name})`}
                        />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
