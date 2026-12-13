"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { loadStarter } from "@/app/admin/actions";
import Notice, { type Msg } from "./Notice";

export default function LoadStarter() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<Msg | null>(null);
  return (
    <div className="space-y-3">
      <button className="btn btn-primary" disabled={pending} onClick={() => start(async () => { const r = await loadStarter(); setMsg({ ok: r.ok, text: r.message }); router.refresh(); })}>
        {pending ? "Loading…" : "Load my starter content"}
      </button>
      <Notice msg={msg} />
    </div>
  );
}
