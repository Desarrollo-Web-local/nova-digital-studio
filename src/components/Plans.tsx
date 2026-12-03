import { Check, Sparkles } from "lucide-react";
import { whatsappLink } from "@/lib/config";
import { revealDelay } from "@/lib/motion";
import SectionHeading from "./SectionHeading";

type Plan = {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Plan Inicial",
    price: "$89.990",
    tagline: "Para mostrar tus servicios y recibir cotizaciones",
    features: [
      "Landing page para mostrar servicios y cotizar",
      "Panel de administración",
      "Configuración Google (Search Console, Analytics y Perfil de Negocio)",
      "Sin pago de mantención mensual",
    ],
  },
  {
    name: "Plan Comercio",
    price: "$119.990",
    tagline: "Para vender tus productos directamente en tu web",
    features: [
      "Página e-commerce con links de pago en la misma web",
      "Gestión de catálogo",
      "Configuración Google (Search Console, Analytics y Perfil de Negocio)",
      "Mantención y despliegue mensual adaptable según lo que decidas contratar y tu presupuesto",
    ],
  },
  {
    name: "Plan Pro IA",
    price: "$179.990",
    tagline: "Para atender a tus clientes con inteligencia artificial",
    featured: true,
    features: [
      "Landing page o e-commerce a elección",
      "Funciones de inteligencia artificial integradas para consultas de clientes",
      "Configuración Google (Search Console, Analytics y Perfil de Negocio)",
      "4 meses de mantención mensual incluidos",
    ],
  },
];

export default function Plans() {
  return (
    <section id="planes" className="bg-gradient-to-b from-lilac via-lilac/50 to-white py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="Planes"
          title="Elige el plan que se ajusta a tu negocio"
          subtitle="Precios únicos en pesos chilenos. Pagas el 100% recién cuando recibes tu sitio terminado"
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <div key={plan.name} data-reveal style={revealDelay(i, 90)} className="flex">
            <div
              className={`lift relative flex w-full flex-col rounded-2xl p-8 ${
                plan.featured
                  ? "border-2 border-accent bg-gradient-to-b from-ice to-white shadow-[0_24px_50px_-28px_rgba(37,99,235,0.55)] hover:shadow-[0_32px_60px_-28px_rgba(37,99,235,0.65)] lg:-my-3 lg:py-11"
                  : "border border-slate-200 bg-white hover:border-violet-200 hover:shadow-[0_24px_50px_-30px_rgba(15,23,42,0.35)]"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                  <Sparkles size={13} /> Recomendado
                </span>
              )}

              <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted">{plan.tagline}</p>

              <p className="mt-6 flex items-baseline gap-2">
                <span className={`text-4xl font-extrabold tracking-tight ${plan.featured ? "text-accent" : "text-ink"}`}>
                  {plan.price}
                </span>
                <span className="text-sm text-muted">pago único</span>
              </p>

              <ul className="mt-8 flex-1 space-y-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-ink">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                        plan.featured ? "bg-accent text-white" : "bg-blue-50 text-accent"
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(
                  `Hola Nova Digital Studio, me interesa el ${plan.name} (${plan.price}). ¿Podemos conversar sobre mi proyecto?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`press mt-10 inline-flex justify-center rounded-full px-6 py-3.5 text-sm font-semibold ${
                  plan.featured
                    ? "bg-accent text-white hover:bg-accent-dark"
                    : "bg-ink text-white hover:bg-accent"
                }`}
              >
                Elegir {plan.name}
              </a>
            </div>
            </div>
          ))}
        </div>

        <p data-reveal className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-muted">
          <span className="font-semibold text-ink">Siempre priorizamos tus necesidades:</span> si tu
          proyecto requiere algo distinto, adaptamos el plan a lo que realmente necesitas y a tu presupuesto
        </p>
      </div>
    </section>
  );
}
