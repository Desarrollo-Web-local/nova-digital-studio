export const BRAND_NAME = "Nova Digital Studio";

/** Número en formato internacional sin "+" (usado por wa.me) */
export const WHATSAPP_NUMBER = "56933908593";
export const WHATSAPP_DISPLAY = "+56 9 3390 8593";
export const CONTACT_EMAIL = "matias.tirado.sa@gmail.com";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const SUPABASE_HOST = "ujtqgbqstrdqacrjgpls.supabase.co";

/** true si la URL apunta al Storage público de Supabase (optimizable por next/image) */
export function isSupabaseImage(url: string) {
  try {
    const u = new URL(url);
    return u.hostname === SUPABASE_HOST && u.pathname.startsWith("/storage/v1/object/public/");
  } catch {
    return false;
  }
}

/** "https://www.micasaenelsur.cl/inicio" -> "micasaenelsur.cl" */
export function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * Foto del perfil de Matías. Para cambiarla, deja la imagen en
 * public/ (ej. public/Matias.jpeg, idealmente 800×800 o más) y escribe aquí
 * su ruta pública, ej. "/Matias.jpeg". Si está vacío se muestra un marcador.
 */
export const PROFILE_PHOTO = "/Matias.jpeg";
export const LINKEDIN_URL = "https://www.linkedin.com/in/matiastiradoingcivilindustrial";
