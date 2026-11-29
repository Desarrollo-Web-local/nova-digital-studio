import { existsSync } from "node:fs";
import path from "node:path";
import { BRAND_NAME } from "@/lib/config";

const LOGO_SRC = "/images/logo.png";

function hasLogoFile() {
  return existsSync(path.join(process.cwd(), "public", "images", "logo.png"));
}

/**
 * Muestra /images/logo.png si existe en public/images/.
 * Mientras no esté subido, muestra la marca en texto con un monograma.
 */
export default function Logo({
  tone = "dark",
  size = "md",
}: {
  tone?: "dark" | "light";
  size?: "sm" | "md";
}) {
  if (hasLogoFile()) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- proporción del logo desconocida
      <img
        src={LOGO_SRC}
        alt={BRAND_NAME}
        className={`w-auto object-contain ${size === "sm" ? "h-7" : "h-9"}`}
      />
    );
  }

  return (
    <span
      className={`flex items-center gap-2 font-bold tracking-tight ${
        tone === "light" ? "text-white" : "text-ink"
      } ${size === "sm" ? "text-sm" : "text-base"}`}
    >
      <span
        className={`grid place-items-center rounded-lg bg-accent font-extrabold text-white ${
          size === "sm" ? "h-6 w-6 text-xs" : "h-7 w-7 text-sm"
        }`}
        aria-hidden="true"
      >
        N
      </span>
      {BRAND_NAME}
    </span>
  );
}
