"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveSettingsAction, type ActionState } from "@/app/admin/actions";
import { Field } from "./form-fields";
import { showAdminToast } from "./admin-toast";
import type { AdminSettings } from "./types";

const initialState: ActionState = { ok: false };

export function SettingsForm({ settings }: { settings: AdminSettings }) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(saveSettingsAction, initialState);
  useEffect(() => { if (state.ok) showAdminToast("Settings saved.", "success"); router.refresh(); }, [state.ok, router]);
  const err = (k: string) => state.fieldErrors?.[k];

  return (
    <form className="admin-form-grid" action={formAction}>
      {state.message && !state.ok ? <div className="admin-alert" style={{ gridColumn: "1 / -1" }}>{state.message}</div> : null}
      {state.ok ? <div className="admin-alert ok" style={{ gridColumn: "1 / -1" }}>Settings saved.</div> : null}
      <Field label="Business name" error={err("name")}><input name="name" className="admin-input" defaultValue={settings.name} /></Field>
      <Field label="Tagline" error={err("tagline")}><input name="tagline" className="admin-input" defaultValue={settings.tagline} /></Field>
      <Field label="Since (year)" error={err("since")}><input name="since" type="number" className="admin-input" defaultValue={settings.since} /></Field>
      <Field label="Phone display" error={err("phoneDisplay")}><input name="phoneDisplay" className="admin-input" defaultValue={settings.phoneDisplay} /></Field>
      <Field label="Phone href" error={err("phoneHref")}><input name="phoneHref" className="admin-input" defaultValue={settings.phoneHref} /></Field>
      <Field label="Phone display (secondary)" error={err("phoneDisplaySecondary")} hint="Shown as a second phone in the header."><input name="phoneDisplaySecondary" className="admin-input" defaultValue={settings.phoneDisplaySecondary ?? ""} /></Field>
      <Field label="Phone href (secondary)" error={err("phoneHrefSecondary")}><input name="phoneHrefSecondary" className="admin-input" defaultValue={settings.phoneHrefSecondary ?? ""} /></Field>
      <Field label="WhatsApp href" error={err("whatsappHref")}><input name="whatsappHref" className="admin-input" defaultValue={settings.whatsappHref} /></Field>
      <Field label="Contact email" error={err("email")}><input name="email" type="email" className="admin-input" defaultValue={settings.email} /></Field>
      <Field label="Enquiry email" error={err("enquiryEmail")}><input name="enquiryEmail" type="email" className="admin-input" defaultValue={settings.enquiryEmail} /></Field>
      <Field label="Address lines" hint="One line per row." error={err("addressLines")} full><textarea name="addressLines" className="admin-textarea" defaultValue={settings.addressLines.join("\n")} /></Field>
      <Field label="Kitchen hours" error={err("kitchenHours")}><input name="kitchenHours" className="admin-input" defaultValue={settings.kitchenHours} /></Field>
      <Field label="Care hours" error={err("careHours")}><input name="careHours" className="admin-input" defaultValue={settings.careHours} /></Field>
      <Field label="Maps href" error={err("mapsHref")} full><input name="mapsHref" className="admin-input" defaultValue={settings.mapsHref} /></Field>
      <div className="admin-field full form-actions">
        <button className="admin-btn admin-btn-primary" disabled={pending} type="submit">{pending ? "Saving…" : "Save settings"}</button>
      </div>
    </form>
  );
}
