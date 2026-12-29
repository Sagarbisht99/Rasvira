"use client";

import { showAdminToast } from "./admin-toast";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteProductAction, deleteCategoryAction, deleteArticleAction, deleteEnquiryAction, deleteOrderAction, deleteTestimonialAction } from "@/app/admin/actions";
import { TrashIcon } from "./icons";
import { ConfirmDialog } from "./confirm-dialog";

export function DeleteButton({
  resource,
  id,
  label,
}: {
  resource: "products" | "categories" | "blogs" | "enquiries" | "orders" | "testimonials";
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
        : resource === "orders" ? deleteOrderAction
        : resource === "testimonials" ? deleteTestimonialAction
        : deleteEnquiryAction;
      const res = await action(id);
      if (!res.ok) {
        showAdminToast(res.message || "Delete failed.");
      } else {
        setOpen(false);
        const noun = resource === "categories" ? "Category" : resource === "enquiries" ? "Enquiry" : resource === "orders" ? "Order" : resource === "blogs" ? "Blog" : resource === "products" ? "Product" : "Testimonial";
        showAdminToast(`${noun} deleted.`, "success");
        router.refresh();
      }
    });
  }

  return (
    <>
      <button type="button" className="admin-icon-btn danger" onClick={() => setOpen(true)} disabled={pending} aria-label={`Delete ${label}`} title="Delete">
        <TrashIcon size={15} />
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
