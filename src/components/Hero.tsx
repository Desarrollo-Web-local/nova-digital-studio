import { ArrowRight, CircleCheck, Clock, Wallet } from "lucide-react";
import { cssVar } from "@/lib/motion";

const heroDelay = (ms: number) => cssVar("--hero-delay", `${ms}ms`);

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pt-36 pb-20 sm:pt-44 sm:pb-28">
      {/* Tintes de color muy tenues en las esquinas; el centro queda blanco para el texto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_0%_0%,var(--color-ice-2),transparent_70%),radial-gradient(45%_55%_at_100%_0%,var(--color-lilac),transparent_70%),linear-gradient(to_bottom,transparent_70%,var(--color-ice))]"
      />
      <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-16 px-6 sm:px-10 lg:px-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span
            className="hero-in inline-flex items-center gap-2 rounded-full border border-blue-100 bg-ice px-3 py-1 text-xs font-semibold text-muted"
            style={heroDelay(0)}
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="live-ping absolute inset-0 rounded-full bg-accent" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Estudio de desarrollo web en Chile
          </span>

          <h1 style={heroDelay(80)} className="hero-in mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.4rem]">
            Páginas web a medida en código, <span className="text-accent">listas en 5 días</span>
          </h1>

          <p style={heroDelay(160)} className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            Pagas el 100% recién cuando tu sitio está terminado y te lo entregamos. El diseño lo decides
            tú desde el día uno: lo apruebas antes de escribir una sola línea de código
          </p>

          <div style={heroDelay(240)} className="hero-in mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#planes"
              className="press group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(37,99,235,0.7)] hover:bg-accent-dark hover:shadow-[0_14px_28px_-12px_rgba(37,99,235,0.8)]"
            >
              Ver planes
              <ArrowRight size={16} className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
            </a>
            <a
              href="#portafolio"
              className="press inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-semibold text-ink hover:border-blue-200 hover:bg-ice"
            >
              Ver portafolio
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            <li style={heroDelay(320)} className="hero-in flex items-center gap-2">
              <CircleCheck size={16} className="text-accent" /> Sin pago por adelantado
            </li>
            <li style={heroDelay(390)} className="hero-in flex items-center gap-2">
              <CircleCheck size={16} className="text-accent" /> Sin plantillas
            </li>
            <li style={heroDelay(460)} className="hero-in flex items-center gap-2">
              <CircleCheck size={16} className="text-accent" /> Panel de administración incluido
            </li>
          </ul>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}

function HeroPreview() {
  return (
    <div className="hero-in relative mx-auto w-full max-w-lg lg:max-w-none" style={heroDelay(200)} aria-hidden="true">
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-ice-2 via-white to-lilac" />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_60px_-30px_rgba(15,23,42,0.25)]">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-soft px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <div className="ml-3 flex-1 rounded-md border border-slate-200 bg-white px-3 py-1 text-[11px] text-muted">
            tunegocio.cl
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="h-3 w-20 rounded-full bg-ink" />
            <div className="flex gap-3">
              <div className="h-2 w-10 rounded-full bg-slate-200" />
              <div className="h-2 w-10 rounded-full bg-slate-200" />
              <div className="h-2 w-10 rounded-full bg-slate-200" />
            </div>
          </div>

          <div className="mt-10 space-y-3">
            <div className="h-4 w-4/5 rounded-full bg-ink" />
            <div className="h-4 w-3/5 rounded-full bg-ink" />
            <div className="h-2.5 w-2/3 rounded-full bg-slate-200" />
          </div>
          <div className="mt-6 h-8 w-28 rounded-full bg-accent" />
          <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="preview-bar h-full w-full rounded-full bg-accent/70" />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="preview-card relative rounded-xl border border-slate-100 bg-soft p-3"
                style={cssVar("--card-delay", `${i * 2400}ms`)}
              >
                <span
                  className="preview-card-ring pointer-events-none absolute -inset-px rounded-xl opacity-0 ring-2 ring-accent/60"
                  style={cssVar("--card-delay", `${i * 2400}ms`)}
                />
                <div className="aspect-[4/3] rounded-lg bg-slate-200/70" />
                <div className="mt-3 h-2 w-3/4 rounded-full bg-slate-300" />
                <div className="mt-2 h-2 w-1/2 rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="float-soft absolute -left-4 top-1/3 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:flex">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-accent">
          <Wallet size={18} />
        </span>
        <div>
          <p className="text-xs text-muted">Pago por adelantado</p>
          <p className="text-sm font-bold text-ink">$0</p>
        </div>
      </div>

      <div style={cssVar("--float-delay", "-3s")} className="float-soft absolute -right-4 -bottom-5 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:flex">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-lilac text-violet-700">
          <Clock size={18} />
        </span>
        <div>
          <p className="text-xs text-muted">Entrega</p>
          <p className="text-sm font-bold text-ink">5 días</p>
        </div>
      </div>
    </div>
  );
}
