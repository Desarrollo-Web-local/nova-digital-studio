import type { Proyecto } from "./types";
import { domainOf } from "./config";

/**
 * Rubro de respaldo para los proyectos actuales, por si la columna `rubro`
 * aún no existe en Supabase o está vacía. Se busca por título y por dominio.
 */
const RUBROS: { titulo: string; dominio: string; rubro: string }[] = [
  { titulo: "Mi Casa en el Sur", dominio: "micasaenelsur.com", rubro: "Asesoría inmobiliaria" },
  { titulo: "EquipaDepto", dominio: "equipadepto-web.vercel.app", rubro: "Diseño de interiores" },
  { titulo: "SillaUP", dominio: "sillaup.cl", rubro: "Asistencia técnica para adultos mayores" },
  { titulo: "Escapes La Florida", dominio: "escapeslaflorida.cl", rubro: "Taller de tubos de escape para automóviles" },
];

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

export function rubroOf(p: Pick<Proyecto, "titulo" | "url_sitio" | "rubro">): string | null {
  const own = p.rubro?.trim();
  if (own) return own;
  const t = norm(p.titulo ?? "");
  const d = p.url_sitio ? domainOf(p.url_sitio) : "";
  return RUBROS.find((r) => norm(r.titulo) === t || (d && r.dominio === d))?.rubro ?? null;
}
