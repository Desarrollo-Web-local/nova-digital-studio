import { getProyectos } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import ProjectGrid from "./ProjectGrid";
import { revealDelay } from "@/lib/motion";

export default function Portfolio({ children }: { children: React.ReactNode }) {
  return (
    <section id="portafolio" className="bg-white py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="Portafolio"
          title="Proyectos reales, en línea y funcionando"
          subtitle="Cada sitio está hecho a medida, en código y con el diseño que eligió cada cliente"
        />
        <p data-reveal style={revealDelay(1)} className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-slate-500 text-pretty">
          Hemos desarrollado más sitios de los que ves aquí. Esta es una selección de proyectos cuyos dueños nos
          autorizaron a mostrarlos como ejemplo y referencia
        </p>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export async function PortfolioContent() {
  const proyectos = await getProyectos();
  return <ProjectGrid proyectos={proyectos} />;
}

export function PortfolioSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-slate-200">
          <div className="aspect-[16/10] bg-soft" />
          <div className="space-y-3 p-6">
            <div className="h-3 w-1/4 rounded-full bg-slate-200" />
            <div className="h-4 w-2/3 rounded-full bg-slate-200" />
            <div className="h-3 w-full rounded-full bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
