import { describe, expect, it } from "vitest";
import { hasSupabaseAuthEnv } from "@/lib/env";

describe("hasSupabaseAuthEnv", () => {
  it("returns true when the public Supabase env is present", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://demo.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon-key";

    expect(hasSupabaseAuthEnv()).toBe(true);
  });
});
