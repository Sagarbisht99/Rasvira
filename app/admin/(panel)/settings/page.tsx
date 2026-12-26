import { connection } from "next/server";
import { getAdminSettings } from "@/lib/admin-data";
import { getAdminSession } from "@/lib/auth";
import { SettingsForm } from "@/components/admin/settings-form";
import { SourceBanner } from "@/components/admin/source-banner";

export default async function SettingsPage() {
  await connection();
  await getAdminSession();

  const result = await getAdminSettings();

  return (
    <>
      {result.source === "fallback" && <SourceBanner warning={result.warning} />}
      <div className="admin-card">
        <h3>Site identity</h3>
        <div className="card-sub" style={{ marginBottom: 16 }}>
          This data drives the public site.
        </div>
        <SettingsForm settings={result.settings} />
      </div>
    </>
  );
}
