"use server";

import { createPublicClient } from "@/lib/supabase";

export type ReviewFormState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "error"; message: string; fields?: Partial<Record<"nombre" | "comentario" | "calificacion", string>> };

const LIMITS = { nombre: 80, empresa: 120, comentario: 600 };

function text(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim().replace(/\s+/g, " ") : "";
}

/**
 * Guarda una reseña enviada desde el sitio público. Queda oculta (visible = false)
 * hasta que se apruebe desde /admin.
 */
export async function submitReview(_prev: ReviewFormState, formData: FormData): Promise<ReviewFormState> {
  // Campo trampa para bots: si viene con contenido se finge éxito y no se guarda nada
  if (text(formData, "website")) return { status: "ok" };

  const nombre = text(formData, "nombre");
  const empresa = text(formData, "empresa");
  const comentario = (formData.get("comentario")?.toString() ?? "").trim();
  const calificacion = Number(formData.get("calificacion"));

  const fields: NonNullable<Extract<ReviewFormState, { status: "error" }>["fields"]> = {};
  if (nombre.length < 2) fields.nombre = "Escribe tu nombre";
  else if (nombre.length > LIMITS.nombre) fields.nombre = `Máximo ${LIMITS.nombre} caracteres`;
  if (comentario.length < 10) fields.comentario = "Cuéntanos un poco más (mínimo 10 caracteres)";
  else if (comentario.length > LIMITS.comentario) fields.comentario = `Máximo ${LIMITS.comentario} caracteres`;
  if (!Number.isInteger(calificacion) || calificacion < 1 || calificacion > 5) {
    fields.calificacion = "Elige de 1 a 5 estrellas";
  }

  if (Object.keys(fields).length > 0) {
    return { status: "error", message: "Revisa los campos marcados", fields };
  }

  const { error } = await createPublicClient()
    .from("resenas")
    .insert({
      cliente_nombre: nombre,
      nombre,
      empresa: empresa ? empresa.slice(0, LIMITS.empresa) : null,
      comentario,
      calificacion,
      visible: false,
    });

  if (error) {
    console.error("[resenas:envio]", error.message);
    return {
      status: "error",
      message: "No pudimos guardar tu reseña en este momento. Inténtalo de nuevo en unos minutos",
    };
  }

  return { status: "ok" };
}
