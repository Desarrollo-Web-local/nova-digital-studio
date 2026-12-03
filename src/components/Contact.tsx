import { Mail, MessageCircle } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/config";
import CopyEmailButton from "./CopyEmailButton";

export default function Contact() {
  return (
    <section id="contacto" className="bg-gradient-to-b from-white to-ice py-24 sm:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
        <div data-reveal className="rounded-3xl bg-ink px-6 py-14 sm:px-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Contacto</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white text-balance sm:text-4xl">
              Tu página web lista en 5 días
            </h2>
            <p className="mt-4 text-slate-300 text-pretty">
              Cuéntanos qué necesitas y te enviamos una propuesta sin compromiso. Pagas solo cuando recibes
              tu sitio terminado
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
            <div className="lift flex flex-col rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 hover:shadow-[0_20px_40px_-24px_rgba(37,99,235,0.6)]">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white">
                <MessageCircle size={19} />
              </span>
              <p className="mt-4 text-sm text-slate-400">WhatsApp</p>
              <p className="mt-1 text-lg font-bold text-white">{WHATSAPP_DISPLAY}</p>
              <a
                href={whatsappLink("Hola Nova Digital Studio, quiero comenzar mi página web")}
                target="_blank"
                rel="noopener noreferrer"
                className="press mt-6 inline-flex justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                Escribir por WhatsApp
              </a>
            </div>

            <div className="lift flex flex-col rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 hover:shadow-[0_20px_40px_-24px_rgba(37,99,235,0.6)]">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white">
                <Mail size={19} />
              </span>
              <p className="mt-4 text-sm text-slate-400">Correo electrónico</p>
              <p className="mt-1 text-lg font-bold break-all text-white">{CONTACT_EMAIL}</p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Cotización página web")}`}
                  className="press inline-flex flex-1 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-slate-100"
                >
                  Enviar correo
                </a>
                <CopyEmailButton email={CONTACT_EMAIL} variant="dark" className="flex-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
