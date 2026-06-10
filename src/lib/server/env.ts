import { env } from '$env/dynamic/private';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_ANON_KEY, PUBLIC_APP_URL } from '$env/static/public';

export const publicEnv = { supabaseUrl: PUBLIC_SUPABASE_URL, supabaseAnonKey: PUBLIC_SUPABASE_ANON_KEY, appUrl: PUBLIC_APP_URL || 'http://localhost:5173' };
export const privateEnv = { serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY || '', scraperApiKey: env.SCRAPERAPI_KEY || '', stripeSecretKey: env.STRIPE_SECRET_KEY || '', stripeWebhookSecret: env.STRIPE_WEBHOOK_SECRET || '', stripeStarterPrice: env.STRIPE_PRICE_STARTER || '', stripeProPrice: env.STRIPE_PRICE_PRO || '' };
