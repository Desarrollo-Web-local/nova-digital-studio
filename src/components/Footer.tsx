import Link from "next/link";
import { Lock, Mail, MessageCircle } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/config";
import Logo from "./Logo";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#perfil", label: "Perfil" },
  { href: "#planes", label: "Planes" },
  { href: "#resenas", label: "Reseñas" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-[1600px] px-6 py-14 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Páginas web a medida en código, listas en 5 días y con pago 100% contra entrega
            </p>
          </div>

          <nav aria-label="Secciones">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink">Secciones</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink">Contacto</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-accent"
                >
                  <Mail size={15} className="shrink-0" /> {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <MessageCircle size={15} className="shrink-0" /> {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© Nova Digital Studio · Hecho a medida en Chile</p>
          <Link
            href="/admin"
            prefetch={false}
            className="inline-flex items-center gap-1 transition-colors hover:text-muted"
          >
            <Lock size={11} /> Acceso administración
          </Link>
        </div>
      </div>
    </footer>
  );
}
