import { notFound, redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";
import { getSection } from "@/lib/admin-config";
import EditForm from "@/components/admin/EditForm";

export const dynamic = "force-dynamic";

export default async function ItemPage({ params }: { params: { section: string; id: string } }) {
  const cfg = getSection(params.section);
  if (!cfg || cfg.kind !== "list") notFound();
  const db = serverClient();
  const { data: u } = await db.auth.getUser();
  if (!u.user) redirect("/admin/login");

  const isNew = params.id === "new";
  let initial: Record<string, any> = {};
  if (!isNew) {
    const { data } = await db.from("items").select("data").eq("id", params.id).maybeSingle();
    if (!data) notFound();
    initial = data.data || {};
  }
  return (
    <>
      <div className="mb-6">
        <a href={`/admin/${cfg.slug}`} className="text-sm text-muted hover:text-fg">← Back to {cfg.title}</a>
        <h1 className="mt-3 text-2xl font-semibold">{isNew ? `Add ${cfg.itemName}` : `Edit ${cfg.itemName}`}</h1>
      </div>
      <EditForm cfg={cfg} id={isNew ? null : params.id} initial={initial} />
    </>
  );
}
