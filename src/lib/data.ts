import { cache } from "react";
import { publicClient } from "./supabase/public";
import { STARTER_SETTINGS, STARTER_ITEMS } from "./starter";
import type { D, Item, SiteData } from "./types";

function starterSiteData(): SiteData {
  const items: Record<string, Item[]> = {};
  for (const [collection, list] of Object.entries(STARTER_ITEMS)) {
    items[collection] = list.map((data, i) => ({ id: `starter-${collection}-${i}`, collection, sort_order: i, visible: true, data }));
  }
  return { settings: STARTER_SETTINGS, items, fromStarter: true };
}

/**
 * Loads everything the public site needs.
 * - Brand new database (no settings saved yet): shows the starter content so the site is never empty.
 * - Database unreachable while the site is already live: throws, so Vercel keeps serving the last good copy.
 */
export const getSiteData = cache(async (): Promise<SiteData> => {
  try {
    const db = publicClient();
    const [s, i] = await Promise.all([
      db.from("settings").select("value").eq("key", "site").maybeSingle(),
      db.from("items").select("*").eq("visible", true).order("sort_order", { ascending: true }),
    ]);
    if (s.error) throw new Error(s.error.message);
    if (i.error) throw new Error(i.error.message);
    if (!s.data) return starterSiteData();
    const items: Record<string, Item[]> = {};
    for (const row of (i.data || []) as Item[]) (items[row.collection] ||= []).push(row);
    return { settings: (s.data.value || {}) as D, items, fromStarter: false };
  } catch (e) {
    if (process.env.NEXT_PHASE === "phase-production-build") return starterSiteData();
    throw e;
  }
});

/** A section shows when it is switched on AND has content (or is always-on like About/Contact). */
export const isOn = (settings: D, key: string) => settings[`show_${key}`] !== false;
