import { LayoutDashboard, Palette, Search, Wallet } from "lucide-react";
import SectionHeading from "./SectionHeading";

const items = [
  {
    icon: Wallet,
    title: "Pago 100% contra entrega",
    text: "No pagas nada por adelantado. Revisas tu sitio terminado y recién ahí pagas",
  },
  {
    icon: Palette,
    title: "Diseño aprobado desde el día 1",
    text: "Tú decides cómo se ve tu marca. Validamos el diseño contigo antes de programar",
  },
  {
    icon: LayoutDashboard,
    title: "Panel de administración incluido",
    text: "Edita fotos, videos, textos y promociones tú mismo, sin depender de nadie",
  },
  {
    icon: Search,
    title: "Configuración completa de Google",
    text: "Search Console, Analytics y Perfil de Negocio listos para que te encuentren",
  },
];

export default function ValueProps() {
  return (
    <section id="servicios" className="bg-soft py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="Servicios"
          title="Todo lo que tu negocio necesita para vender en línea"
          subtitle="Un proceso simple y transparente, pensado para que tengas el control desde el comienzo"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 transition-shadow hover:shadow-[0_12px_30px_-18px_rgba(15,23,42,0.3)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-accent">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 text-base font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
