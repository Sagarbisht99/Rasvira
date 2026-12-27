import { connection } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listAdminArticles } from "@/lib/admin-data";
import { ARTICLE_CATEGORIES } from "@/lib/journal-categories";
import { SourceBanner } from "@/components/admin/source-banner";
import { BlogsManager } from "@/components/admin/blogs-manager";

export default async function BlogsPage() {
  await connection();
  await getAdminSession();
  const result = await listAdminArticles();
  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <BlogsManager articles={result.articles} categories={ARTICLE_CATEGORIES} />
    </>
  );
}
