import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/** Cliente sin sesión para lecturas públicas en el servidor */
export function createPublicClient() {
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

let browserClient: SupabaseClient | null = null;

/** Cliente con sesión persistente para el panel de administración (navegador) */
export function getBrowserClient() {
  if (!browserClient) browserClient = createClient(url, anonKey);
  return browserClient;
}

export const MEDIA_BUCKET = "media";
