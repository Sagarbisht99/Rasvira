import { connection } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listAdminCategories } from "@/lib/admin-data";
import { SourceBanner } from "@/components/admin/source-banner";
import { CategoriesManager } from "@/components/admin/categories-manager";

export default async function CategoriesPage() {
  await connection();
  await getAdminSession();
  const result = await listAdminCategories();
  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <CategoriesManager categories={result.categories} />
    </>
  );
}
