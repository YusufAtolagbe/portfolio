import type { MetadataRoute } from "next";
import { getSiteData } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  let slugs: string[] = [];
  try {
    const { items } = await getSiteData();
    slugs = (items.projects || []).map((p) => p.data.slug);
  } catch {}
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...slugs.map((s) => ({ url: `${base}/projects/${s}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
