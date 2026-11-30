"use client";

import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/lib/config";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#portafolio", label: "Portafolio" },
  { href: "#planes", label: "Planes" },
  { href: "#resenas", label: "Reseñas" },
];

export default function Navbar({ logo }: { logo: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sección activa: la que cruza la franja central de la pantalla
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        // Primero las que salen y luego las que entran, para no borrar la recién activada
        for (const e of entries) {
          if (!e.isIntersecting) setActive((cur) => (cur === `#${e.target.id}` ? null : cur));
        }
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-200 ${
        scrolled || open
          ? "border-b border-slate-200/80 bg-white/90 backdrop-blur-md"
          : "border-b border-transparent bg-white/0"
      }`}
    >
      <nav className="mx-auto flex h-20 w-full max-w-[1600px] items-center justify-between gap-4 px-6 sm:px-10 md:h-24 lg:px-16">
        <a href="#inicio" className="flex items-center" aria-label="Nova Digital Studio, ir al inicio">
          {logo}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={`nav-link text-sm font-medium transition-colors duration-200 hover:text-ink ${
                  active === l.href ? "text-ink" : "text-muted"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Hola Nova Digital Studio, me gustaría cotizar una página web")}
            target="_blank"
            rel="noopener noreferrer"
            className="press hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-accent sm:inline-flex"
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="press grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-soft md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="menu-in border-t border-slate-200 bg-white px-6 pb-5 sm:px-10 md:hidden">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? "true" : undefined}
                  className={`flex items-center justify-between py-3 text-base font-medium transition-colors ${
                    active === l.href ? "text-accent" : "text-ink"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink("Hola Nova Digital Studio, me gustaría cotizar una página web")}
            target="_blank"
            rel="noopener noreferrer"
            className="press flex w-full justify-center rounded-full bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            Contacto por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
