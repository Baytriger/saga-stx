import "server-only";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client.
 *
 * This uses the SERVICE ROLE key, which bypasses Row Level Security.
 * It must only ever be imported from server-side code (API routes,
 * route handlers, server actions) — never from a "use client" component,
 * and never returned to the browser.
 *
 * Required env vars (set in .env.local / your host's env config):
 *   SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 */

let cachedClient: SupabaseClient<any, "public", any> | null = null;

export function getSupabaseAdmin(): SupabaseClient<any, "public", any> {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your environment."
    );
  }

  if (!cachedClient) {
    cachedClient = createClient(url, serviceKey, {
      auth: { persistSession: false },
    });
  }

  return cachedClient;
}
