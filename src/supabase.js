import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ilsacdifplrxzsulriym.supabase.co'
const supabaseKey = 'sb_publishable_NXpaUfB2RXrH1mPsSEmnrg_TAQeBEex'

export const supabase = createClient(supabaseUrl, supabaseKey)
