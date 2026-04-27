import { createBrowserClient } from "@supabase/ssr";
import { readSupabaseEnv } from "@/lib/env";

export function createClient() {
  const env = readSupabaseEnv();

  return createBrowserClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
