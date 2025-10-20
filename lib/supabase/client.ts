/**
 * Supabase Client Configuration
 *
 * This file creates a Supabase client for use in client-side components.
 * It uses the browser's environment to access Supabase.
 */

import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/types/database'

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
