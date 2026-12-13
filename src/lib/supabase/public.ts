import { createClient } from "@supabase/supabase-js";

// Read-only client for the public website. It has no login, so pages stay fast and cacheable.
// Every request is tagged "content" so the admin area can refresh the site the moment you save.
export function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input: any, init: any) => fetch(input, { ...init, next: { tags: ["content"], revalidate: 3600 } } as any),
    },
  });
}
