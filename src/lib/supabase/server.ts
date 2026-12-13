import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Client for the admin area. It carries your login session (stored in a secure cookie).
export function serverClient() {
  const store = cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    {
      cookies: {
        getAll() {
          return store.getAll();
        },
        setAll(list) {
          try {
            list.forEach(({ name, value, options }) => store.set(name, value, options));
          } catch {
            // Called from a page (not an action): safe to ignore, middleware refreshes the session.
          }
        },
      },
    }
  );
}
