import { connection } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listAdminTestimonials } from "@/lib/admin-data";
import { SourceBanner } from "@/components/admin/source-banner";
import { TestimonialsManager } from "@/components/admin/testimonials-manager";

export default async function TestimonialsPage() {
  await connection();
  await getAdminSession();
  const result = await listAdminTestimonials();
  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <TestimonialsManager testimonials={result.testimonials} />
    </>
  );
}
