import { existsSync } from "node:fs";
import path from "node:path";
import { BRAND_NAME } from "@/lib/config";

const LOGO_SRC = "/images/logo.png";

/**
 * El PNG actual (1672×941) trae mucho margen blanco: el texto ocupa solo la
 * zona central. Este recorte (en píxeles del archivo original) se aplica por
 * CSS para que el logo se vea grande sin modificar la imagen.
 * Si cambias el logo por uno ya recortado, pon CROP = null.
 */
const IMAGE = { width: 1672, height: 941 };
const CROP: { x: number; y: number; width: number; height: number } | null = {
  x: 280,
  y: 332,
  width: 1122,
  height: 266,
};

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
    const height = size === "sm" ? "h-9" : "h-11 sm:h-12 md:h-14";

    if (!CROP) {
      return (
        // eslint-disable-next-line @next/next/no-img-element -- proporción del logo desconocida
        <img src={LOGO_SRC} alt={BRAND_NAME} className={`${height} w-auto max-w-full object-contain`} />
      );
    }

    return (
      <span
        className={`relative block max-w-full shrink-0 overflow-hidden ${height}`}
        style={{ aspectRatio: `${CROP.width} / ${CROP.height}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- recorte por CSS de un PNG con margen */}
        <img
          src={LOGO_SRC}
          alt={BRAND_NAME}
          width={IMAGE.width}
          height={IMAGE.height}
          className="absolute max-w-none"
          style={{
            width: `${(IMAGE.width / CROP.width) * 100}%`,
            height: "auto",
            left: `${(-CROP.x / CROP.width) * 100}%`,
            top: `${(-CROP.y / CROP.height) * 100}%`,
          }}
        />
      </span>
    );
  }

  return (
    <span
      className={`flex items-center gap-2 font-bold tracking-tight ${
        tone === "light" ? "text-white" : "text-ink"
      } ${size === "sm" ? "text-sm" : "text-lg md:text-xl"}`}
    >
      <span
        className={`grid place-items-center rounded-lg bg-accent font-extrabold text-white ${
          size === "sm" ? "h-6 w-6 text-xs" : "h-9 w-9 text-base md:h-10 md:w-10"
        }`}
        aria-hidden="true"
      >
        N
      </span>
      {BRAND_NAME}
    </span>
  );
}
