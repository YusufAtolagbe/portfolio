"use server";
// Everything the admin area can do on the server. Each action first checks that you are logged in.
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { serverClient } from "@/lib/supabase/server";
import { LIST_COLLECTIONS } from "@/lib/admin-config";
import { STARTER_ITEMS, STARTER_SETTINGS } from "@/lib/starter";
import { slugify } from "@/lib/utils";

type Result = { ok: boolean; message: string; id?: string };

async function guard() {
  const db = serverClient();
  const { data } = await db.auth.getUser();
  if (!data.user) redirect("/admin/login");
  return db;
}

/** Makes the public site show your changes straight away. */
function refreshSite() {
  revalidateTag("content");
  revalidatePath("/", "layout");
}

const fail = (e: any): Result => {
  // A redirect (not logged in) is not an error: let it through.
  if (typeof e?.digest === "string" && e.digest.startsWith("NEXT_REDIRECT")) throw e;
  return { ok: false, message: `Something went wrong: ${e?.message || e}` };
};

export async function signIn(email: string, password: string): Promise<Result> {
  const db = serverClient();
  const { error } = await db.auth.signInWithPassword({ email: email.trim(), password });
  if (error) return { ok: false, message: "That email or password is not right. Please try again." };
  return { ok: true, message: "Welcome back." };
}

export async function signOut() {
  const db = serverClient();
  await db.auth.signOut();
  redirect("/admin/login");
}

export async function saveSettings(patch: Record<string, any>): Promise<Result> {
  try {
    const db = await guard();
    const { data: row } = await db.from("settings").select("value").eq("key", "site").maybeSingle();
    const value = { ...(row?.value || {}), ...patch };
    const { error } = await db.from("settings").upsert({ key: "site", value, updated_at: new Date().toISOString() });
    if (error) throw error;
    refreshSite();
    return { ok: true, message: "Saved. Your site is updated." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveItem(collection: string, id: string | null, data: Record<string, any>): Promise<Result> {
  try {
    if (!LIST_COLLECTIONS.includes(collection)) throw new Error("Unknown section");
    const db = await guard();

    if (collection === "projects") {
      const { data: all } = await db.from("items").select("id,data").eq("collection", "projects");
      const taken = new Set((all || []).filter((r: any) => r.id !== id).map((r: any) => r.data?.slug));
      let slug = data.slug || slugify(data.name || "project");
      if (!data.slug) {
        let n = 2;
        const base = slug;
        while (taken.has(slug)) slug = `${base}-${n++}`;
      }
      data = { ...data, slug };
    }

    if (id) {
      const { error } = await db.from("items").update({ data, updated_at: new Date().toISOString() }).eq("id", id);
      if (error) throw error;
      refreshSite();
      return { ok: true, message: "Saved. Your site is updated.", id };
    }
    const { data: last } = await db.from("items").select("sort_order").eq("collection", collection).order("sort_order", { ascending: false }).limit(1);
    const sort_order = (last?.[0]?.sort_order ?? -1) + 1;
    const { data: created, error } = await db.from("items").insert({ collection, data, sort_order, visible: true }).select("id").single();
    if (error) throw error;
    refreshSite();
    return { ok: true, message: "Added. Your site is updated.", id: created.id };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteItem(id: string): Promise<Result> {
  try {
    const db = await guard();
    const { error } = await db.from("items").delete().eq("id", id);
    if (error) throw error;
    refreshSite();
    return { ok: true, message: "Deleted." };
  } catch (e) {
    return fail(e);
  }
}

export async function setVisible(id: string, visible: boolean): Promise<Result> {
  try {
    const db = await guard();
    const { error } = await db.from("items").update({ visible }).eq("id", id);
    if (error) throw error;
    refreshSite();
    return { ok: true, message: visible ? "Now shown on the site." : "Now hidden from the site." };
  } catch (e) {
    return fail(e);
  }
}

/** Moves an item up or down by swapping places with its neighbour. */
export async function moveItem(id: string, dir: "up" | "down"): Promise<Result> {
  try {
    const db = await guard();
    const { data: me } = await db.from("items").select("collection").eq("id", id).single();
    if (!me) throw new Error("Item not found");
    const { data: rows, error } = await db.from("items").select("id").eq("collection", me.collection).order("sort_order").order("created_at");
    if (error) throw error;
    const ids = (rows || []).map((r: any) => r.id as string);
    const i = ids.indexOf(id);
    const j = dir === "up" ? i - 1 : i + 1;
    if (j < 0 || j >= ids.length) return { ok: true, message: "Already at the end." };
    [ids[i], ids[j]] = [ids[j], ids[i]];
    for (let k = 0; k < ids.length; k++) {
      const { error: e2 } = await db.from("items").update({ sort_order: k }).eq("id", ids[k]);
      if (e2) throw e2;
    }
    refreshSite();
    return { ok: true, message: "Order updated." };
  } catch (e) {
    return fail(e);
  }
}

/** One click: copies the starter content into an empty database. */
export async function loadStarter(): Promise<Result> {
  try {
    const db = await guard();
    const { data: row } = await db.from("settings").select("key").eq("key", "site").maybeSingle();
    const { count } = await db.from("items").select("id", { count: "exact", head: true });
    if (row || (count || 0) > 0) return { ok: false, message: "Your site already has content, so nothing was changed. Starter content only loads into an empty site." };
    const { error } = await db.from("settings").upsert({ key: "site", value: STARTER_SETTINGS });
    if (error) throw error;
    const rows = Object.entries(STARTER_ITEMS).flatMap(([collection, list]) => list.map((data, i) => ({ collection, data, sort_order: i, visible: true })));
    const { error: e2 } = await db.from("items").insert(rows);
    if (e2) throw e2;
    refreshSite();
    return { ok: true, message: "Starter content loaded. Your site is now filled in." };
  } catch (e) {
    return fail(e);
  }
}
