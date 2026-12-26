import { connection } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listAdminArticles, listAdminCategories } from "@/lib/admin-data";
import { SourceBanner } from "@/components/admin/source-banner";
import { BlogsManager } from "@/components/admin/blogs-manager";

export default async function BlogsPage() {
  await connection();
  await getAdminSession();
  const [result, cats] = await Promise.all([listAdminArticles(), listAdminCategories()]);
  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <BlogsManager articles={result.articles} categories={cats.categories} />
    </>
  );
}
