"use client";

import { showAdminToast } from "./admin-toast";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateEnquiryStatusAction } from "@/app/admin/actions";
import type { AdminEnquiryStatus } from "./types";

export function EnquiryStatusSelect({ id, status }: { id: string; status: AdminEnquiryStatus }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const options: AdminEnquiryStatus[] = ["new", "contacted", "closed"];

  return (
    <select
      className="admin-select"
      style={{ width: 130, opacity: pending ? 0.6 : 1 }}
      value={status}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value;
        startTransition(async () => {
          const res = await updateEnquiryStatusAction(id, next);
          if (!res.ok) showAdminToast(res.message || "Could not update status.");
          showAdminToast("Status updated.", "success");
        router.refresh();
        });
      }}
      aria-label="Enquiry status"
    >
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
