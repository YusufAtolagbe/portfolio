import type { Metadata } from "next";
import { serverClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

// Frame for the admin area. The login page shows without it.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data } = await serverClient().auth.getUser();
  if (!data.user) return <>{children}</>;
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-5">
          <a href="/admin" className="font-mono text-sm font-semibold">Admin</a>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noopener" className="btn btn-ghost btn-sm">View site</a>
            <form action={signOut}><button className="btn btn-ghost btn-sm">Log out</button></form>
          </div>
        </div>
      </header>
      <div className="mx-auto w-full max-w-3xl px-5 py-8">{children}</div>
    </div>
  );
}
