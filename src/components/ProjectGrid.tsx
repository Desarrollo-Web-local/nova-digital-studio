"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, FolderOpen, Globe, MousePointerClick, Play } from "lucide-react";
import type { Proyecto } from "@/lib/types";
import { domainOf, isSupabaseImage } from "@/lib/config";
import VideoModal from "./VideoModal";
import SitePreviewModal from "./SitePreviewModal";

type Modal = { kind: "site" | "video"; url: string; title: string } | null;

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
        {proyectos.map((p) => (
          <article
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.35)]"
          >
            <Preview
              proyecto={p}
              onOpen={
                p.url_sitio && p.embeddable
                  ? () => setModal({ kind: "site", url: p.url_sitio!, title: p.titulo })
                  : undefined
              }
            />

            <div className="flex flex-1 flex-col p-6">
              {p.categoria && (
                <span className="text-xs font-bold uppercase tracking-wider text-accent">{p.categoria}</span>
              )}
              <h3 className="mt-2 text-lg font-bold text-ink">{p.titulo}</h3>
              {p.descripcion && <p className="mt-2 text-sm leading-relaxed text-muted">{p.descripcion}</p>}

              <div className="mt-auto flex flex-col gap-2 pt-6">
                {p.url_sitio && p.embeddable && (
                  <button
                    type="button"
                    onClick={() => setModal({ kind: "site", url: p.url_sitio!, title: p.titulo })}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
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
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
                        p.embeddable
                          ? "border border-slate-200 py-2 text-ink hover:border-slate-300 hover:bg-soft"
                          : "bg-accent py-2.5 text-white hover:bg-accent-dark"
                      }`}
                    >
                      Abrir en pestaña nueva <ArrowUpRight size={15} />
                    </a>
                  )}
                  {p.video_url && (
                    <button
                      type="button"
                      onClick={() => setModal({ kind: "video", url: p.video_url!, title: p.titulo })}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <Play size={14} /> Ver demo en video
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {modal?.kind === "site" && <SitePreviewModal url={modal.url} title={modal.title} onClose={close} />}
      {modal?.kind === "video" && <VideoModal url={modal.url} title={modal.title} onClose={close} />}
    </>
  );
}

function Preview({ proyecto: p, onOpen }: { proyecto: Proyecto; onOpen?: () => void }) {
  const content = p.imagen_url ? (
    <Image
      src={p.imagen_url}
      alt={p.titulo}
      fill
      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
      unoptimized={!isSupabaseImage(p.imagen_url)}
      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  ) : p.url_sitio && p.embeddable ? (
    <LiveThumbnail url={p.url_sitio} title={p.titulo} />
  ) : (
    <DomainCard label={p.url_sitio ? domainOf(p.url_sitio) : p.titulo} />
  );

  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-soft">
      {content}
      {onOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Probar ${p.titulo} aquí`}
          className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/50 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink shadow">
            <MousePointerClick size={14} /> Probar web aquí
          </span>
        </button>
      )}
    </div>
  );
}

/** Miniatura en vivo: el sitio real renderizado a escala sobre una tarjeta con su dominio */
function LiveThumbnail({ url, title }: { url: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <DomainCard label={domainOf(url)} />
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

function DomainCard({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-gradient-to-br from-white via-soft to-blue-50">
      <div className="flex items-center gap-1.5 border-b border-slate-200/70 bg-white/70 px-3 py-2" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-accent shadow-sm ring-1 ring-slate-200">
          <Globe size={20} />
        </span>
        <span className="max-w-full truncate text-sm font-semibold text-ink">{label}</span>
      </div>
    </div>
  );
}
