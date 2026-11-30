"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, LoaderCircle, Monitor, RotateCw, ShieldCheck, Smartphone, X } from "lucide-react";
import { domainOf } from "@/lib/config";

type Device = "desktop" | "mobile";

/** Si el sitio no termina de cargar en este tiempo, se ofrece abrirlo en una pestaña nueva */
const LOAD_TIMEOUT_MS = 10000;

export default function SitePreviewModal({
  url,
  title,
  rubro,
  onClose,
}: {
  url: string;
  title: string;
  rubro?: string | null;
  onClose: () => void;
}) {
  const [device, setDevice] = useState<Device>(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? "mobile" : "desktop",
  );
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Cierre animado: se marca data-closing y se desmonta al terminar la animación (180ms)
  const [closing, setClosing] = useState(false);
  const requestClose = useCallback(() => setClosing(true), []);
  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(onClose, 180);
    return () => clearTimeout(t);
  }, [closing, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && requestClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [requestClose]);

  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [loading, device, reloadKey]);

  function switchDevice(d: Device) {
    if (d === device) return;
    setDevice(d);
    setLoading(true);
    setFailed(false);
  }

  function reload() {
    setLoading(true);
    setFailed(false);
    setReloadKey((k) => k + 1);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vista interactiva de ${title}`}
      data-closing={closing ? "" : undefined}
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-2 backdrop-blur-sm sm:p-6"
      onClick={requestClose}
    >
      <div
        className="modal-panel flex h-full max-h-[94vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra superior */}
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-3 py-2.5 sm:px-5">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{title}</p>
              <p className="truncate text-xs text-muted">{domainOf(url)}</p>
            </div>
          </div>

          <div className="inline-flex rounded-full border border-slate-200 bg-soft p-1" role="group" aria-label="Tipo de vista">
            {(
              [
                { id: "desktop", label: "Escritorio", icon: Monitor },
                { id: "mobile", label: "Móvil", icon: Smartphone },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={device === id}
                onClick={() => switchDevice(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  device === id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={reload}
              aria-label="Recargar"
              className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              <RotateCw size={16} />
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir sitio en pestaña nueva"
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-soft md:px-3"
            >
              <span className="hidden md:inline">Abrir en pestaña nueva</span> <ArrowUpRight size={15} />
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={requestClose}
              aria-label="Cerrar vista"
              className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-soft hover:text-ink"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Área de navegación */}
        <div className="relative flex flex-1 justify-center overflow-hidden bg-soft">
          <div
            className={`relative h-full transition-[width] duration-300 ease-out ${
              device === "mobile"
                ? "my-3 w-[390px] max-w-full overflow-hidden rounded-[2rem] border-[6px] border-ink shadow-xl sm:my-5"
                : "w-full"
            }`}
            style={device === "mobile" ? { height: "calc(100% - 2.5rem)" } : undefined}
          >
            {loading && !failed && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white px-6 text-center text-muted">
                <LoaderCircle className="animate-spin text-accent" />
                <p className="text-sm">Cargando {domainOf(url)}</p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  ¿Tarda mucho? Ábrelo en una pestaña nueva
                </a>
              </div>
            )}
            {failed && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-br from-white via-soft to-blue-50 p-6">
                <div className="flex max-w-sm flex-col items-center text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-accent shadow-sm ring-1 ring-slate-200">
                    <Globe size={22} />
                  </span>
                  <p className="mt-4 text-lg font-bold text-ink">{title}</p>
                  {rubro && <p className="mt-1 text-sm text-muted">{rubro}</p>}
                  <p className="mt-1 text-sm font-medium text-accent">{domainOf(url)}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500">
                    <ShieldCheck size={14} className="mr-1 inline -translate-y-px text-slate-400" />
                    Este sitio no permite mostrarse dentro de otras páginas o está tardando en responder. Puedes
                    visitarlo directamente, se abrirá en una pestaña nueva
                  </p>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-dark"
                  >
                    Abrir sitio en pestaña nueva <ArrowUpRight size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={reload}
                    className="mt-3 text-xs font-semibold text-muted hover:text-ink"
                  >
                    Intentar cargar de nuevo
                  </button>
                </div>
              </div>
            )}
            <iframe
              key={`${device}-${reloadKey}`}
              src={url}
              title={`Sitio web de ${title}`}
              onLoad={() => {
                setLoading(false);
                setFailed(false);
              }}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full bg-white"
            />
          </div>
        </div>

        <p className="border-t border-slate-100 px-5 py-2.5 text-center text-xs text-muted">
          Navega libremente dentro del sitio. Si no carga aquí,{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:underline">
            ábrelo en una pestaña nueva
          </a>
        </p>
      </div>
    </div>
  );
}
