/* lib/sanctuary/supabaseClient.ts
 * Supabase Realtime client — used ONLY for ephemeral broadcast channels.
 * No database tables are read or written. Privacy by design.
 * Free tier: 500 concurrent connections, unlimited channel messages.
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Guard against missing env vars (SSR / misconfigured .env.local)
const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnon) {
  throw new Error(
    '[Sanctuary] Missing Supabase env vars.\n' +
    'Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local'
  );
}

// Singleton — safe to import from any component
let _supabase: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    _supabase = createClient(supabaseUrl, supabaseAnon, {
      realtime: {
        params: {
          eventsPerSecond: 10, // rate-limit client sends
        },
      },
      // Disable auto-connecting to PostgREST — we only use Realtime
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return _supabase;
}

// Named export kept for backwards compat — lazily initialised
export const supabase = getSupabase();