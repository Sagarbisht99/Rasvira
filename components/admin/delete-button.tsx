"use client";

import { showAdminToast } from "./admin-toast";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteProductAction, deleteCategoryAction, deleteArticleAction, deleteEnquiryAction } from "@/app/admin/actions";
import { TrashIcon } from "./icons";
import { ConfirmDialog } from "./confirm-dialog";

export function DeleteButton({
  resource,
  id,
  label,
}: {
  resource: "products" | "categories" | "blogs" | "enquiries";
  id: string;
  label: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  function handleDelete() {
    startTransition(async () => {
      const action = resource === "products" ? deleteProductAction
        : resource === "categories" ? deleteCategoryAction
        : resource === "blogs" ? deleteArticleAction
        : deleteEnquiryAction;
      const res = await action(id);
      if (!res.ok) {
        showAdminToast(res.message || "Delete failed.");
      } else {
        setOpen(false);
        showAdminToast("Enquiry deleted.", "success");
        router.refresh();
      }
    });
  }

  return (
    <>
      <button className="admin-btn admin-btn-danger" onClick={() => setOpen(true)} disabled={pending} style={{ height: 30, padding: "0 8px" }}>
        <TrashIcon size={14} /> Delete
      </button>
      <ConfirmDialog
        open={open}
        title="Confirm delete"
        message={`Delete ${label}? This cannot be undone.`}
        confirmLabel="Delete"
        pending={pending}
        onConfirm={handleDelete}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
