import { createClient as createSupabaseClient } from '@supabase/supabase-js'

let supabaseBrowserClient: ReturnType<typeof createSupabaseClient> | null = null

export function createBrowserClient() {
  if (typeof window === 'undefined') {
    throw new Error('createBrowserClient can only be used in the browser')
  }

  if (!supabaseBrowserClient) {
    supabaseBrowserClient = createSupabaseClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  }

  return supabaseBrowserClient
}
