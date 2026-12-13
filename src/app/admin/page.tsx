import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";
import { SECTIONS } from "@/lib/admin-config";
import LoadStarter from "@/components/admin/LoadStarter";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const db = serverClient();
  const { data: u } = await db.auth.getUser();
  if (!u.user) redirect("/admin/login");
  const { data: row, error } = await db.from("settings").select("value").eq("key", "site").maybeSingle();
  const { data: items } = await db.from("items").select("collection");
  const counts: Record<string, number> = {};
  (items || []).forEach((r: any) => (counts[r.collection] = (counts[r.collection] || 0) + 1));
  const empty = !row;
  const noCv = !!row && !row.value?.cv_url;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">What would you like to edit?</h1>
        <p className="mt-1 text-sm text-muted">Every change appears on your live site within a few seconds.</p>
      </div>

      {error && <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">The database could not be reached: {error.message}. If you have not run the database setup yet, follow step 3 of the setup guide.</p>}

      {empty && !error && (
        <div className="card space-y-3 p-5">
          <h2 className="font-semibold">Your site is using the built-in starter content</h2>
          <p className="text-sm text-muted">Press the button once to copy it into your database. After that you can edit every part of it here.</p>
          <LoadStarter />
        </div>
      )}
      {noCv && <p className="rounded-xl bg-accent/10 px-4 py-3 text-sm">Tip: upload your CV in <a className="underline" href="/admin/cv">CV file</a> so the "See my CV" buttons appear.</p>}

      <ul className="grid gap-3 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <li key={s.slug}>
            <a href={`/admin/${s.slug}`} className="card block h-full p-4 transition-colors hover:border-accent/60">
              <p className="font-medium">{s.title}</p>
              <p className="mt-1 text-xs text-muted">{s.blurb}</p>
              {s.collection && <p className="mt-2 font-mono text-xs text-accent">{counts[s.collection] || 0} {counts[s.collection] === 1 ? "entry" : "entries"}</p>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
