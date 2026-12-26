import { connection } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listAdminCategories, listAdminProducts } from "@/lib/admin-data";
import { SourceBanner } from "@/components/admin/source-banner";
import { ProductsManager } from "@/components/admin/products-manager";

export default async function ProductsPage() {
  await connection();
  await getAdminSession();
  const [result, cats] = await Promise.all([listAdminProducts(), listAdminCategories()]);
  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <ProductsManager products={result.products} categories={cats.categories} />
    </>
  );
}
