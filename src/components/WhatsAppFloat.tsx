import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/config";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hola Nova Digital Studio, vi su sitio web y me gustaría cotizar una página")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="wa-float group fixed right-5 bottom-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-[0_12px_30px_-8px_rgba(37,99,235,0.6)] transition-[scale,box-shadow] duration-200 ease-out hover:scale-[1.06] hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.7)] active:scale-95 active:duration-100 sm:right-8 sm:bottom-8"
    >
      <span className="wa-ring absolute inset-0 rounded-full bg-accent" aria-hidden="true" />
      <MessageCircle size={26} className="relative transition-transform duration-300 ease-out group-hover:-rotate-8" />
      <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-1 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-[opacity,translate] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        ¿Hablamos por WhatsApp?
      </span>
    </a>
  );
}
