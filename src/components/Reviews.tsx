import { Star } from "lucide-react";
import { getResenas } from "@/lib/data";
import { revealDelay } from "@/lib/motion";
import SectionHeading from "./SectionHeading";
import ReviewForm from "./ReviewForm";

export default function Reviews({ children }: { children: React.ReactNode }) {
  return (
    <section id="resenas" className="bg-white py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="Reseñas"
          title="Lo que dicen nuestros clientes"
          subtitle="Negocios que ya tienen su sitio a medida funcionando"
        />
        <div className="mt-14">{children}</div>

        <div data-reveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted">¿Trabajaste con nosotros? Nos encantaría leer tu experiencia</p>
          <ReviewForm />
        </div>
      </div>
    </section>
  );
}

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          aria-hidden="true"
          className={n <= value ? "fill-accent text-accent" : "fill-slate-200 text-slate-200"}
        />
      ))}
    </div>
  );
}

/** Tintes suaves que se alternan entre las tarjetas de reseñas */
const REVIEW_TINTS = ["sky-gradient-card", "bg-lilac", "bg-sand"];

export async function ReviewsContent() {
  const resenas = await getResenas();

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {resenas.map((r, i) => {
        const nombre = (r.cliente_nombre || r.nombre || "Cliente").trim();
        const tinte = REVIEW_TINTS[i % REVIEW_TINTS.length];
        return (
          <div key={r.id} data-reveal style={revealDelay(i, 80)} className="flex">
            <figure className={`lift press-card flex w-full flex-col rounded-2xl border border-slate-200/80 p-6 hover:border-slate-300 ${tinte} hover:shadow-[0_16px_34px_-22px_rgba(15,23,42,0.3)]`}>
              <Stars value={r.calificacion} />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink text-pretty">
                “{r.comentario}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-accent ring-1 ring-slate-200/80">
                  {nombre.charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-ink">{nombre}</span>
                  {r.empresa && <span className="block text-xs leading-snug text-muted">{r.empresa}</span>}
                </span>
              </figcaption>
            </figure>
          </div>
        );
      })}
    </div>
  );
}

export function ReviewsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-soft" />
      ))}
    </div>
  );
}
