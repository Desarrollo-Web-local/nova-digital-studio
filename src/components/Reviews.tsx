import { MessageSquareQuote, Star } from "lucide-react";
import { getResenas } from "@/lib/data";
import { revealDelay } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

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
      </div>
    </section>
  );
}

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= value ? "fill-accent text-accent" : "fill-slate-200 text-slate-200"}
        />
      ))}
    </div>
  );
}

export async function ReviewsContent() {
  const resenas = await getResenas();

  if (resenas.length === 0) {
    return (
      <div data-reveal className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-soft px-8 py-14 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-accent shadow-sm">
          <MessageSquareQuote size={22} />
        </span>
        <h3 className="mt-5 text-lg font-bold text-ink">Las primeras reseñas vienen en camino</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Muy pronto compartiremos la experiencia de nuestros clientes
        </p>
      </div>
    );
  }

  return (
    <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
      {resenas.map((r, i) => (
        <div key={r.id} data-reveal style={revealDelay(i)} className="mb-6 break-inside-avoid">
        <figure className="lift rounded-2xl border border-slate-200 bg-soft p-6 hover:border-slate-300 hover:shadow-[0_16px_34px_-22px_rgba(15,23,42,0.3)]">
          <Stars value={r.calificacion} />
          <blockquote className="mt-4 text-[15px] leading-relaxed text-ink">“{r.comentario}”</blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-50 text-sm font-bold text-accent">
              {r.nombre.trim().charAt(0).toUpperCase()}
            </span>
            <span className="text-sm font-semibold text-ink">{r.nombre}</span>
          </figcaption>
        </figure>
        </div>
      ))}
    </div>
  );
}

export function ReviewsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-soft" />
      ))}
    </div>
  );
}
