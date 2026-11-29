"use server";

import { updateTag } from "next/cache";

/** Invalida el caché del sitio público tras cambios en el panel */
export async function refreshPublicContent() {
  updateTag("proyectos");
  updateTag("resenas");
}
