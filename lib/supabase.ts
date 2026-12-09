import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client for form submissions.
 *
 * Uses the SERVICE ROLE key, which bypasses row-level security. Both env vars
 * are server-only on purpose: never prefix them with NEXT_PUBLIC_, and never
 * import this module from a client component. The site has no browser-side
 * Supabase access at all, so the tables stay closed (RLS on, no policies) and
 * writes only ever happen inside a server action.
 *
 * Returns null when the project isn't configured yet, or when createClient
 * rejects the configuration (it throws on a malformed SUPABASE_URL), so a form
 * can fall back to email-only delivery instead of failing outright. A
 * rejected configuration is logged once and remembered: env vars don't change
 * in a running process, so there is nothing to retry until the next deploy.
 * The logged message is supabase-js's own and never contains the URL or key.
 *
 * A key that is well formed but wrong doesn't throw here; it fails on insert,
 * where storeSubmission (lib/forms.ts) logs it and returns false.
 */
let cached: SupabaseClient | null = null;
let failed = false;

export function getSupabase(): SupabaseClient | null {
  if (cached) return cached;
  if (failed) return null;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;

  try {
    cached = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  } catch (error) {
    failed = true;
    console.error(
      "getSupabase: client not created, forms fall back to email-only delivery:",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
  return cached;
}
