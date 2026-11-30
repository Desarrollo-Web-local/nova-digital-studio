"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, FolderOpen, Globe, MousePointerClick, Play, ShieldCheck } from "lucide-react";
import type { Proyecto } from "@/lib/types";
import { domainOf, isSupabaseImage } from "@/lib/config";
import { rubroOf } from "@/lib/rubros";
import { revealDelay } from "@/lib/motion";
import VideoModal from "./VideoModal";
import SitePreviewModal from "./SitePreviewModal";

type Modal =
  | { kind: "site"; url: string; title: string; rubro: string | null }
  | { kind: "video"; url: string; title: string }
  | null;

/** Si la miniatura en vivo no carga en este tiempo, se muestra la tarjeta de respaldo */
const THUMB_TIMEOUT_MS = 8000;

export default function ProjectGrid({ proyectos }: { proyectos: Proyecto[] }) {
  const [modal, setModal] = useState<Modal>(null);
  const close = useCallback(() => setModal(null), []);

  if (proyectos.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-soft px-8 py-14 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-accent shadow-sm">
          <FolderOpen size={22} />
        </span>
        <h3 className="mt-5 text-lg font-bold text-ink">Pronto verás nuestros proyectos aquí</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Estamos preparando los casos más recientes. Mientras tanto, escríbenos y te mostramos ejemplos
          por WhatsApp
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {proyectos.map((p, i) => {
          const rubro = rubroOf(p);
          const openSite =
            p.url_sitio && p.embeddable
              ? () => setModal({ kind: "site", url: p.url_sitio!, title: p.titulo, rubro })
              : undefined;

          return (
            <div key={p.id} data-reveal style={revealDelay(i)} className="flex">
            <article className="lift group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-[0_24px_48px_-26px_rgba(15,23,42,0.4)]">
              <Preview proyecto={p} rubro={rubro} onOpen={openSite} />

              <div className="flex flex-1 flex-col p-6">
                {p.categoria && (
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">{p.categoria}</span>
                )}
                <h3 className="mt-2 text-lg font-bold text-ink">{p.titulo}</h3>
                {rubro && <RubroTag rubro={rubro} className="mt-2" />}
                {p.descripcion && <p className="mt-3 text-sm leading-relaxed text-muted">{p.descripcion}</p>}

                <div className="mt-auto flex flex-col gap-2 pt-6">
                  {openSite && (
                    <button
                      type="button"
                      onClick={openSite}
                      className="press inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
                    >
                      <MousePointerClick size={15} /> Probar web aquí
                    </button>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {p.url_sitio && (
                      <a
                        href={p.url_sitio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`press inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold ${
                          p.embeddable
                            ? "border border-slate-200 py-2 text-ink hover:border-slate-300 hover:bg-soft"
                            : "bg-accent py-2.5 text-white hover:bg-accent-dark"
                        }`}
                      >
                        Abrir sitio en pestaña nueva <ArrowUpRight size={15} />
                      </a>
                    )}
                    {p.video_url && (
                      <button
                        type="button"
                        onClick={() => setModal({ kind: "video", url: p.video_url!, title: p.titulo })}
                        className="press inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
                      >
                        <Play size={14} /> Ver demo en video
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
            </div>
          );
        })}
      </div>

      {modal?.kind === "site" && (
        <SitePreviewModal url={modal.url} title={modal.title} rubro={modal.rubro} onClose={close} />
      )}
      {modal?.kind === "video" && <VideoModal url={modal.url} title={modal.title} onClose={close} />}
    </>
  );
}

export function RubroTag({ rubro, className = "" }: { rubro: string; className?: string }) {
  return (
    <span
      className={`inline-flex w-fit max-w-full items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium leading-5 tracking-wide text-slate-500 ${className}`}
    >
      <span className="truncate">{rubro}</span>
    </span>
  );
}

function Preview({
  proyecto: p,
  rubro,
  onOpen,
}: {
  proyecto: Proyecto;
  rubro: string | null;
  onOpen?: () => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  const failThumb = useCallback(() => setThumbFailed(true), []);

  const showImage = Boolean(p.imagen_url) && !imageFailed;
  const showLive = !showImage && Boolean(p.url_sitio && p.embeddable) && !thumbFailed;
  const fallback = (
    <SiteFallbackCard
      title={p.titulo}
      rubro={rubro}
      url={p.url_sitio}
      // Sin imagen: si el sitio bloquea el iframe (o no cargó a tiempo), se explica y se ofrece abrirlo
      blocked={Boolean(p.url_sitio) && (!p.embeddable || thumbFailed)}
    />
  );

  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-soft">
      {showImage ? (
        <Image
          src={p.imagen_url!}
          alt={`Vista del sitio ${p.titulo}`}
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
          unoptimized={!isSupabaseImage(p.imagen_url!)}
          onError={() => setImageFailed(true)}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : showLive ? (
        <LiveThumbnail url={p.url_sitio!} title={p.titulo} placeholder={fallback} onFail={failThumb} />
      ) : (
        fallback
      )}

      {onOpen && (showImage || showLive) && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Probar ${p.titulo} aquí`}
          className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/50 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 focus-visible:opacity-100"
        >
          <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow transition-transform duration-300 ease-out group-hover:translate-y-0">
            <MousePointerClick size={14} /> Probar web aquí
          </span>
        </button>
      )}
    </div>
  );
}

/** Miniatura en vivo: el sitio real renderizado a escala; si no carga a tiempo se avisa con onFail */
function LiveThumbnail({
  url,
  title,
  placeholder,
  onFail,
}: {
  url: string;
  title: string;
  placeholder: React.ReactNode;
  onFail: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;
    const t = setTimeout(onFail, THUMB_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [loaded, onFail]);

  return (
    <>
      {placeholder}
      <iframe
        src={url}
        title={`Miniatura de ${title}`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        sandbox="allow-scripts allow-same-origin"
        onLoad={() => setLoaded(true)}
        className={`pointer-events-none absolute top-0 left-0 h-[400%] w-[400%] origin-top-left scale-25 border-0 bg-white transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

/** Tarjeta de respaldo: nombre, rubro y dominio del sitio, con aviso si bloquea la vista incrustada */
function SiteFallbackCard({
  title,
  rubro,
  url,
  blocked,
}: {
  title: string;
  rubro: string | null;
  url: string | null;
  blocked: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col bg-gradient-to-br from-white via-soft to-blue-50">
      <div className="flex items-center gap-1.5 border-b border-slate-200/70 bg-white/70 px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        {url && (
          <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
            {domainOf(url)}
          </span>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1.5 overflow-hidden px-5 text-center">
        <p className="max-w-full truncate text-base font-bold text-ink">{title}</p>
        {rubro && <p className="max-w-full truncate text-xs text-muted">{rubro}</p>}
        {url && (
          <p className="inline-flex max-w-full items-center gap-1 text-xs font-medium text-accent">
            <Globe size={12} className="shrink-0" />
            <span className="truncate">{domainOf(url)}</span>
          </p>
        )}

        {blocked && url && (
          <>
            <p className="mt-1 line-clamp-2 max-w-xs text-[11px] leading-snug text-slate-500">
              <ShieldCheck size={11} className="mr-1 inline -translate-y-px text-slate-400" />
              Este sitio no permite mostrarse dentro de otras páginas, pero puedes visitarlo directamente
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="press mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-accent"
            >
              Abrir sitio en pestaña nueva <ArrowUpRight size={13} />
            </a>
          </>
        )}
      </div>
    </div>
  );
}
