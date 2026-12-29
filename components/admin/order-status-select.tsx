"use client";

import { showAdminToast } from "./admin-toast";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateOrderStatusAction } from "@/app/admin/actions";
import type { AdminOrderStatus } from "./types";

const OPTIONS: AdminOrderStatus[] = [
  "new",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

export function OrderStatusSelect({
  id,
  status,
  width = 140,
}: {
  id: string;
  status: AdminOrderStatus;
  width?: number;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <select
      className="admin-select"
      style={{ width, opacity: pending ? 0.6 : 1 }}
      value={status}
      disabled={pending}
      onChange={(event) => {
        const next = event.target.value;
        startTransition(async () => {
          const res = await updateOrderStatusAction(id, next);
          if (!res.ok) {
            showAdminToast(res.message || "Could not update status.");
            return;
          }
          showAdminToast("Order status updated.", "success");
          router.refresh();
        });
      }}
      aria-label="Order status"
    >
      {OPTIONS.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
