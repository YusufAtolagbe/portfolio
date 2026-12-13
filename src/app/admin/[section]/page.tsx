import { notFound, redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";
import { getSection } from "@/lib/admin-config";
import EditForm from "@/components/admin/EditForm";
import ItemList, { type Row } from "@/components/admin/ItemList";

export const dynamic = "force-dynamic";

export default async function SectionPage({ params }: { params: { section: string } }) {
  const cfg = getSection(params.section);
  if (!cfg) notFound();
  const db = serverClient();
  const { data: u } = await db.auth.getUser();
  if (!u.user) redirect("/admin/login");

  const head = (
    <div className="mb-6">
      <a href="/admin" className="text-sm text-muted hover:text-fg">← Back to all sections</a>
      <h1 className="mt-3 text-2xl font-semibold">{cfg.title}</h1>
      <p className="mt-1 text-sm text-muted">{cfg.blurb}</p>
    </div>
  );

  if (cfg.kind === "single") {
    const { data } = await db.from("settings").select("value").eq("key", "site").maybeSingle();
    return (<>{head}<EditForm cfg={cfg} initial={data?.value || {}} /></>);
  }

  const { data } = await db.from("items").select("*").eq("collection", cfg.collection as string).order("sort_order").order("created_at");
  const rows: Row[] = (data || []).map((it: any) => {
    const t = cfg.thumbKey ? it.data?.[cfg.thumbKey] : null;
    const thumb = Array.isArray(t) ? t[0]?.url : t?.url;
    return { id: it.id, title: it.data?.[cfg.titleKey || "title"] || "", subtitle: cfg.subtitleKey ? it.data?.[cfg.subtitleKey] : "", thumb, visible: it.visible };
  });
  return (<>{head}<ItemList slug={cfg.slug} itemName={cfg.itemName || "item"} rows={rows} /></>);
}
