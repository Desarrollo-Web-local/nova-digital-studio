import Image from "next/image";
import { ArrowUpRight, Building2, Factory, GraduationCap, Landmark, Rocket } from "lucide-react";
import { LINKEDIN_URL, PROFILE_PHOTO } from "@/lib/config";
import { revealDelay } from "@/lib/motion";

const experiencia = [
  {
    icon: Factory,
    org: "Colchones Rosen",
    text: "Eliminó un déficit semanal promedio de 300 colchones y aumentó en 25% la capacidad del área de vulcanizado manual (de 32 a 40 colchones diarios) mediante análisis y simulación de procesos",
    metric: "+25% capacidad",
  },
  {
    icon: Landmark,
    org: "Municipalidad de Pucón · Rentas y Patentes",
    text: "Digitalizó registros de contribuyentes, priorizó rutas de inspección y desarrolló herramientas de seguimiento en Excel y Power BI",
    metric: "Power BI",
  },
  {
    icon: Building2,
    org: "BancoEstado",
    text: "Desarrolló desde cero una cartera de más de 35 clientes microempresarios y comercializó soluciones de financiamiento y terminales POS",
    metric: "+35 clientes",
  },
  {
    icon: Rocket,
    org: "Proyectos y emprendimiento",
    text: "Liderazgo de un proyecto inmobiliario de loteos y evaluación financiera y de mercado en SillaUP (CORFO, Jump Chile, ETM Day) y Termoarenix (Top 30 Brain UC), además del desarrollo web a medida en Nova Digital Studio",
    metric: "CORFO · Brain UC",
  },
];

export default function Profile() {
  return (
    <section id="perfil" className="relative border-t border-slate-200/70 bg-white py-24 sm:py-28">
      <div className="mx-auto grid w-full max-w-[1600px] gap-14 px-6 sm:px-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-16">
        {/* Foto */}
        <div data-reveal="scale" className="mx-auto w-full max-w-xs sm:max-w-sm lg:sticky lg:top-32 lg:max-w-none lg:self-start">
          <div className="relative">
            <div className="absolute -inset-4 -z-0 rounded-[2.25rem] bg-gradient-to-br from-blue-100/70 via-white to-transparent" aria-hidden="true" />
            <div className="relative aspect-square overflow-hidden rounded-3xl sm:aspect-[4/5] border border-slate-200 bg-white shadow-[0_30px_60px_-34px_rgba(15,23,42,0.35)]">
              {PROFILE_PHOTO ? (
                <Image
                  src={PROFILE_PHOTO}
                  alt="Matías Tirado - Ingeniero Civil Industrial"
                  fill
                  sizes="(min-width: 1024px) 34vw, 384px"
                  className="object-cover object-[50%_22%]"
                />
              ) : (
                <PhotoPlaceholder />
              )}
            </div>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="press group absolute -bottom-5 left-1/2 inline-flex w-max max-w-[calc(100vw-2.5rem)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-slate-200 bg-white py-2 pr-3.5 pl-2 text-xs font-semibold text-ink shadow-lg sm:pr-4 sm:text-sm hover:border-[#0a66c2]/40"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0a66c2] text-white">
                <LinkedInIcon />
              </span>
              <span className="truncate">/in/matiastiradoingcivilindustrial</span>
              <ArrowUpRight size={15} className="shrink-0 text-muted transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Texto */}
        <div>
          <p data-reveal className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
            Quién está detrás
          </p>
          <h2 data-reveal style={revealDelay(1)} className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Matías Tirado
          </h2>
          <p data-reveal style={revealDelay(2)} className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-muted">
            <GraduationCap size={17} className="text-accent" />
            Ingeniero Civil Industrial · Universidad Mayor
          </p>
          <p data-reveal style={revealDelay(3)} className="mt-6 max-w-2xl text-base leading-relaxed text-muted text-pretty">
            Ingeniero Civil Industrial especializado en análisis de datos, optimización de procesos, operaciones,
            evaluación de proyectos y desarrollo de soluciones web a medida. Cada sitio de Nova Digital Studio
            nace con esa mirada: entender cómo funciona tu negocio antes de escribir código
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {experiencia.map(({ icon: Icon, org, text, metric }, i) => (
              <li key={org} data-reveal style={revealDelay(i + 3, 80)} className="flex">
                <div className="lift press-card group flex w-full flex-col rounded-2xl border border-slate-200/80 bg-soft/60 p-5 hover:border-slate-300 hover:shadow-[0_16px_34px_-22px_rgba(15,23,42,0.35)]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-accent transition-colors duration-300 ease-out group-hover:bg-accent group-hover:text-white">
                      <Icon size={19} />
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-accent">
                      {metric}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-ink">{org}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Marcador mientras no haya foto: se reemplaza solo con definir PROFILE_PHOTO en lib/config.ts */
function PhotoPlaceholder() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-white via-soft to-blue-50">
      <div className="flex flex-col items-center gap-4">
        <span className="grid h-28 w-28 place-items-center rounded-full border border-slate-200 bg-white text-3xl font-extrabold tracking-tight text-accent shadow-sm">
          MT
        </span>
        <span className="text-xs font-medium tracking-wide text-slate-400">Matías Tirado</span>
      </div>
    </div>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
