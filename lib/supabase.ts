import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Carnation = {
  id: string
  nickname: string
  message: string
  x: number   // 0–95 (% from left, clamped so flower stays in viewport)
  y: number   // 0–90 (% from top)
  color: string
  created_at: string
}
