"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SectionCfg } from "@/lib/admin-config";
import { saveItem, saveSettings } from "@/app/admin/actions";
import FieldInput from "./Fields";
import Notice, { type Msg } from "./Notice";

// One form for both kinds of screens: a single settings screen, or one item of a list.
export default function EditForm({ cfg, id, initial }: { cfg: SectionCfg; id?: string | null; initial: Record<string, any> }) {
  const router = useRouter();
  const isItem = cfg.kind === "list";
  const [values, setValues] = useState<Record<string, any>>(() => {
    const v: Record<string, any> = {};
    for (const f of cfg.fields) {
      const cur = initial?.[f.key];
      // "Show section" switches are on unless they were turned off.
      v[f.key] = f.type === "bool" && f.key.startsWith("show_") ? cur !== false : cur ?? (["lines", "tags", "gallery"].includes(f.type) ? [] : f.type === "bool" ? false : f.type === "image" ? null : "");
    }
    return v;
  });
  const [busy, setBusy] = useState(0);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<Msg | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const missing = cfg.fields.find((f) => f.required && !String(values[f.key] ?? "").trim());
    if (missing) { setMsg({ ok: false, text: `Please fill in "${missing.label}".` }); document.getElementById(`f-${missing.key}`)?.focus(); return; }
    setSaving(true); setMsg(null);
    const data = isItem ? { ...(initial || {}), ...values } : values;
    const res = isItem ? await saveItem(cfg.collection as string, id || null, data) : await saveSettings(values);
    setSaving(false);
    setMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      router.refresh();
      if (isItem) setTimeout(() => router.push(`/admin/${cfg.slug}`), 700);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      {cfg.fields.map((f) => (
        <FieldInput key={f.key} f={f} value={values[f.key]} onChange={(v) => setValues((s) => ({ ...s, [f.key]: v }))} onBusy={(d) => setBusy((b) => b + d)} />
      ))}
      <Notice msg={msg} />
      <div className="sticky bottom-0 -mx-5 flex gap-3 border-t border-line bg-bg/95 px-5 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        <button type="submit" className="btn btn-primary" disabled={saving || busy > 0}>{saving ? "Saving…" : busy > 0 ? "Uploading…" : "Save"}</button>
        <a href={isItem ? `/admin/${cfg.slug}` : "/admin"} className="btn btn-ghost">Cancel</a>
      </div>
    </form>
  );
}
