import { Suspense } from "react";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminShell } from "@/components/admin/admin-shell";

export const instant = false;

export default function PanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="admin-loading">Loading admin…</div>
      }
    >
      <AdminPanel>{children}</AdminPanel>
    </Suspense>
  );
}

async function AdminPanel({ children }: { children: ReactNode }) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return (
    <AdminShell username={session.username} expiresAt={session.expiresAt}>
      {children}
    </AdminShell>
  );
}
