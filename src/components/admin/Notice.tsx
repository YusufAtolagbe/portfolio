"use client";

export type Msg = { ok: boolean; text: string };

// Clear success or error message shown after every action.
export default function Notice({ msg }: { msg: Msg | null }) {
  if (!msg) return null;
  return (
    <p role={msg.ok ? "status" : "alert"} aria-live="polite" className={`rounded-xl px-4 py-3 text-sm font-medium ${msg.ok ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-red-500/10 text-red-600 dark:text-red-400"}`}>
      {msg.ok ? "✓ " : "✕ "}{msg.text}
    </p>
  );
}
