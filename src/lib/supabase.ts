import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Supabase is optional at first run. With no keys the site keeps working and
// saves everything in this browser (localStorage). Add the keys in `.env` to
// switch the whole site and the admin panel over to Supabase.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabaseConfigured = Boolean(url && anonKey)

export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey) : null
