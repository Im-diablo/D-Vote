import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface UserProfile {
  id?: string
  email: string
  name: string
  password: string
  voter_id: string
  phone: string
  wallet_address?: string
  voter_id_locked?: boolean
  wallet_locked?: boolean
  created_at?: string
  updated_at?: string
}