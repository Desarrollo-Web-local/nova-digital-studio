import type { CSSProperties } from "react";

/** Retraso escalonado para elementos con data-reveal (70ms entre cada uno, con tope) */
export function revealDelay(index: number, step = 70, max = 420): CSSProperties {
  return { "--reveal-delay": `${Math.min(index * step, max)}ms` } as CSSProperties;
}

/** Variable CSS arbitraria en style={} con tipado correcto */
export function cssVar(name: `--${string}`, value: string): CSSProperties {
  return { [name]: value } as CSSProperties;
}
