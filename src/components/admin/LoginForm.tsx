"use client";
import { useState } from "react";
import { signIn } from "@/app/admin/actions";
import Notice, { type Msg } from "./Notice";

export default function LoginForm() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg | null>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setMsg(null);
    const r = await signIn(String(f.get("email")), String(f.get("password")));
    if (r.ok) { window.location.href = "/admin"; return; }
    setBusy(false); setMsg({ ok: false, text: r.message });
  }
  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <label htmlFor="email" className="label">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="input mt-1.5" />
      </div>
      <div>
        <label htmlFor="password" className="label">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="input mt-1.5" />
      </div>
      <Notice msg={msg} />
      <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Signing in…" : "Log in"}</button>
    </form>
  );
}
