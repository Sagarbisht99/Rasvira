import { connection } from "next/server";
import Link from "next/link";
import { listAdminEnquiries } from "@/lib/admin-data";
import { DeleteButton } from "@/components/admin/delete-button";
import { EnquiryStatusSelect } from "@/components/admin/enquiry-status-select";
import { SourceBanner } from "@/components/admin/source-banner";

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const result = await listAdminEnquiries({ status: params.status });

  const statusHref = (status?: string) => {
    const query = status ? `?status=${status}` : "";
    return `/admin/enquiries${query}`;
  };

  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <div className="admin-card">
        <div className="admin-toolbar" style={{ marginBottom: 12 }}>
          <div className="muted">Counts: {result.counts.total} total · {result.counts.new} new · {result.counts.contacted} contacted · {result.counts.closed} closed</div>
        </div>
        <div className="admin-toolbar" style={{ marginBottom: 14 }}>
          <Link className="admin-btn" href={statusHref()}>All</Link>
          <Link className="admin-btn" href={statusHref("new")}>New</Link>
          <Link className="admin-btn" href={statusHref("contacted")}>Contacted</Link>
          <Link className="admin-btn" href={statusHref("closed")}>Closed</Link>
        </div>
        {result.enquiries.length === 0 ? (
          <div className="admin-empty">No enquiries found.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Topic</th>
                  <th>Status</th>
                  <th>Mail status</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {result.enquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td className="cell-title">{enquiry.reference}</td>
                    <td>{enquiry.name}</td>
                    <td>{enquiry.email}</td>
                    <td>{enquiry.topic ?? enquiry.spice}</td>
                    <td>
                      <EnquiryStatusSelect id={enquiry.id} status={enquiry.status} />
                    </td>
                    <td>
                      <span className={`badge ${enquiry.emailStatus === "sent" ? "badge-green" : enquiry.emailStatus === "failed" ? "badge-red" : "badge-gray"}`}>
                        {enquiry.emailStatus}
                      </span>
                    </td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      <DeleteButton
                        resource="enquiries"
                        id={enquiry.id}
                        label={`${enquiry.reference} (${enquiry.name})`}
                      />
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
