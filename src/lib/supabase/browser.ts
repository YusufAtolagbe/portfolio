"use client";
import { createBrowserClient } from "@supabase/ssr";

// Used only for uploading files from your browser to Supabase storage.
export function browserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string
  );
}
