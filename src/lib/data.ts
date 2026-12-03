import { cacheLife, cacheTag } from "next/cache";
import { SITE_ORIGINS } from "./config";
import { createPublicClient } from "./supabase";
import type { Proyecto, Resena } from "./types";

export async function getProyectos(): Promise<Proyecto[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("proyectos");

  const { data, error } = await createPublicClient()
    .from("proyectos")
    .select("*")
    .order("orden", { ascending: true });

  if (error) {
    console.error("[proyectos]", error.message);
    return [];
  }

  const proyectos = (data ?? []) as Proyecto[];
  return Promise.all(
    proyectos.map(async (p) => ({
      ...p,
      embeddable: p.url_sitio ? await canBeFramed(p.url_sitio) : false,
    })),
  );
}

/**
 * Revisa las cabeceras del sitio para saber si el navegador lo mostrará dentro
 * de un iframe en esta página. Igual que los navegadores, si hay CSP
 * `frame-ancestors` manda ella y se ignora X-Frame-Options; si no la hay, se
 * respeta X-Frame-Options. Ante cualquier duda (timeout, error de red) se asume
 * que sí se puede: el iframe tiene su propio respaldo si no llega a cargar.
 */
async function canBeFramed(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(5000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; NovaPreviewCheck/1.0)" },
    });
    res.body?.cancel().catch(() => {});

    const csp = res.headers.get("content-security-policy")?.toLowerCase() ?? "";
    const fa = csp
      .split(";")
      .map((d) => d.trim())
      .find((d) => d.startsWith("frame-ancestors"));
    if (fa) {
      const sources = fa.split(/\s+/).slice(1);
      return ourOrigins().some((origin) => sources.some((s) => sourceMatches(s, origin)));
    }

    const xfo = res.headers.get("x-frame-options")?.toLowerCase();
    if (xfo && (xfo.includes("deny") || xfo.includes("sameorigin"))) return false;

    return true;
  } catch {
    return true;
  }
}

/** Orígenes de este sitio: los fijos de config + los que entrega Vercel en cada despliegue */
function ourOrigins(): URL[] {
  const hosts = [
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_URL,
  ]
    .filter(Boolean)
    .map((h) => `https://${h}`);
  return [...new Set([...SITE_ORIGINS, ...hosts])].map((o) => new URL(o));
}

/** ¿La fuente CSP (ej: "https://*.vercel.app", "*", "https:") autoriza este origen? */
function sourceMatches(source: string, origin: URL): boolean {
  if (source === "*") return true;
  if (source === "'none'" || source === "'self'" || source.startsWith("'")) return false;
  if (/^[a-z][a-z0-9+.-]*:$/.test(source)) return origin.protocol === source;

  const m = source.match(/^(?:([a-z][a-z0-9+.-]*):\/\/)?([^/:]+)(?::(\d+|\*))?/);
  if (!m) return false;
  const [, scheme, host, port] = m;

  if (scheme && `${scheme}:` !== origin.protocol) return false;
  if (!scheme && origin.protocol !== "https:" && origin.protocol !== "http:") return false;

  const hostOk = host.startsWith("*.")
    ? origin.hostname.endsWith(host.slice(1))
    : origin.hostname === host;
  if (!hostOk) return false;

  if (port === "*") return true;
  const defaultPort = origin.protocol === "https:" ? "443" : "80";
  return (port ?? defaultPort) === (origin.port || defaultPort);
}

export async function getResenas(): Promise<Resena[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("resenas");

  const { data, error } = await createPublicClient()
    .from("resenas")
    .select("id, cliente_nombre, nombre, empresa, comentario, calificacion, created_at")
    .eq("visible", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[resenas]", error.message);
    return RESENAS_RESPALDO;
  }
  // Si aún no hay reseñas publicadas se muestran las de respaldo
  return data && data.length > 0 ? (data as Resena[]) : RESENAS_RESPALDO;
}

/** Reseñas reales de clientes, usadas si Supabase no responde o la tabla está vacía */
export const RESENAS_RESPALDO: Resena[] = [
  {
    id: "respaldo-micasaenelsur",
    nombre: "Marianela Sanhueza",
    empresa: "Mi Casa en el Sur · micasaenelsur.com",
    calificacion: 5,
    comentario:
      "Quedé súper conforme con la página. Ahora puedo subir y actualizar las propiedades yo misma sin depender de nadie y los clientes me escriben directo al WhatsApp.",
  },
  {
    id: "respaldo-equipadepto",
    nombre: "Alina Tiurina",
    empresa: "EquipaDepto",
    calificacion: 5,
    comentario:
      "Matías entendió enseguida el estilo limpio que buscaba para mostrar los departamentos equipados. La página quedó rápida, ordenada y se ve súper bien en el celular.",
  },
  {
    id: "respaldo-sillaup",
    nombre: "Víctor Soto",
    empresa: "SillaUP · sillaup.cl",
    calificacion: 5,
    comentario:
      "Necesitábamos una web clara y fácil de leer para nuestro público y quedó tal cual la pedimos. Muy buena disposición para ajustar cada detalle hasta dejarla lista.",
  },
  {
    id: "respaldo-escapeslaflorida",
    nombre: "Iván Ramírez",
    empresa: "Escapes La Florida · escapeslaflorida.cl",
    calificacion: 5,
    comentario:
      "Desde que subimos la página nos llegan cotizaciones directo por WhatsApp todos los días. Cumplió con los plazos y quedó funcionando sin problemas.",
  },
];
