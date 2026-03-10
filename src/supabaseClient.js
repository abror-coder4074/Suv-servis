import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://oyhcarkyxakswexdorgx.supabase.co'
const supabaseAnonKey = 'sb_publishable_FuZrHuFHFDtmPaxKHoVPgA_XmWYJbPA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)