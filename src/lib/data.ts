import { cacheLife, cacheTag } from "next/cache";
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
 * Revisa las cabeceras del sitio: si envía X-Frame-Options o una CSP con
 * frame-ancestors restrictivo, el navegador no lo mostrará dentro de un iframe.
 * Ante cualquier duda (timeout, error de red) se asume que sí se puede.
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

    const xfo = res.headers.get("x-frame-options")?.toLowerCase();
    if (xfo && (xfo.includes("deny") || xfo.includes("sameorigin"))) return false;

    const csp = res.headers.get("content-security-policy")?.toLowerCase() ?? "";
    const fa = csp.split(";").map((d) => d.trim()).find((d) => d.startsWith("frame-ancestors"));
    if (fa && !fa.includes("*")) return false;

    return true;
  } catch {
    return true;
  }
}

export async function getResenas(): Promise<Resena[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("resenas");

  const { data, error } = await createPublicClient()
    .from("resenas")
    .select("*")
    .eq("visible", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[resenas]", error.message);
    return [];
  }
  return (data ?? []) as Resena[];
}
