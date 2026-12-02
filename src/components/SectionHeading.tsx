import { revealDelay } from "@/lib/motion";

/** Encabezado de sección: antetítulo, título y bajada entran escalonados */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p data-reveal className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
        {eyebrow}
      </p>
      <h2
        data-reveal
        style={revealDelay(1)}
        className="mt-3 text-3xl font-extrabold tracking-tight text-ink text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p data-reveal style={revealDelay(2)} className="mt-4 text-base leading-relaxed text-muted text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  );
}
