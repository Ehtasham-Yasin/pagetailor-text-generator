import { createClient } from '@supabase/supabase-js';
import { publicEnv, privateEnv } from './env';
export const adminSupabase = createClient(publicEnv.supabaseUrl, privateEnv.serviceRoleKey, { auth: { persistSession: false } });
