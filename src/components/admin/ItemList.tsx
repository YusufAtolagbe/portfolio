"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteItem, moveItem, setVisible } from "@/app/admin/actions";
import Notice, { type Msg } from "./Notice";

export type Row = { id: string; title: string; subtitle?: string; thumb?: string; visible: boolean };

// The list of items in a section, with up/down arrows, hide/show, edit and delete.
export default function ItemList({ slug, itemName, rows }: { slug: string; itemName: string; rows: Row[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<Msg | null>(null);

  function run(fn: () => Promise<{ ok: boolean; message: string }>) {
    start(async () => {
      const r = await fn();
      setMsg({ ok: r.ok, text: r.message });
      router.refresh();
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <a href={`/admin/${slug}/new`} className="btn btn-primary">+ Add {itemName}</a>
      </div>
      <Notice msg={msg} />
      {rows.length === 0 && <p className="card p-6 text-sm text-muted">Nothing here yet. Press "Add {itemName}" to create the first one.</p>}
      <ul className="space-y-3">
        {rows.map((r, i) => (
          <li key={r.id} className={`card flex flex-col gap-3 p-4 sm:flex-row sm:items-center ${r.visible ? "" : "opacity-60"}`}>
            <div className="flex min-w-0 flex-1 items-center gap-3">
              {r.thumb ? <img src={r.thumb} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" /> : <div className="h-12 w-12 shrink-0 rounded-lg bg-line" aria-hidden />}
              <div className="min-w-0">
                <p className="truncate font-medium">{r.title || "Untitled"}</p>
                <p className="truncate text-xs text-muted">{r.visible ? r.subtitle || "Shown on the site" : "Hidden from the site"}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-ghost btn-sm" disabled={pending || i === 0} onClick={() => run(() => moveItem(r.id, "up"))} aria-label={`Move ${r.title} up`}>↑</button>
              <button className="btn btn-ghost btn-sm" disabled={pending || i === rows.length - 1} onClick={() => run(() => moveItem(r.id, "down"))} aria-label={`Move ${r.title} down`}>↓</button>
              <button className="btn btn-ghost btn-sm" disabled={pending} onClick={() => run(() => setVisible(r.id, !r.visible))}>{r.visible ? "Hide" : "Show"}</button>
              <a href={`/admin/${slug}/${r.id}`} className="btn btn-ghost btn-sm">Edit</a>
              <button className="btn btn-danger btn-sm" disabled={pending} onClick={() => { if (confirm(`Are you sure you want to delete "${r.title}"? This cannot be undone.`)) run(() => deleteItem(r.id)); }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
