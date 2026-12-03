"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { CircleCheck, LoaderCircle, PenLine, Star, X } from "lucide-react";
import { submitReview, type ReviewFormState } from "@/app/review-actions";

const initialState: ReviewFormState = { status: "idle" };

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 outline-none transition-[border-color,box-shadow] duration-200 ease-out focus:border-accent focus:ring-4 focus:ring-blue-100 sm:text-sm";

/** Botón "Dejar una reseña" + modal con el formulario */
export default function ReviewForm() {
  const [open, setOpen] = useState(false);
  // Cada apertura monta un formulario nuevo (estado limpio tras un envío)
  const [session, setSession] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setSession((s) => s + 1);
          setOpen(true);
        }}
        className="press group inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-ink shadow-sm hover:border-accent hover:bg-ice hover:text-accent-dark"
      >
        <PenLine size={16} className="transition-transform duration-200 ease-out group-hover:-rotate-12" />
        Dejar una reseña
      </button>

      {open && <ReviewModal key={session} onClose={close} />}
    </>
  );
}

function ReviewModal({ onClose }: { onClose: () => void }) {
  const [state, action, pending] = useActionState(submitReview, initialState);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState<number | null>(null);
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [comentario, setComentario] = useState("");

  // Cierre animado: data-closing y desmontaje al terminar (180ms, igual que los otros modales)
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => panelRef.current?.focus(), []);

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
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [requestClose]);

  const fields = state.status === "error" ? state.fields : undefined;
  const shown = hover ?? rating;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-title"
      data-closing={closing ? "" : undefined}
      className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={requestClose}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="modal-panel sheet-panel text-left outline-none max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur">
          <h3 id="review-title" className="text-base font-bold text-ink">
            {state.status === "ok" ? "¡Gracias por tu reseña!" : "Dejar una reseña"}
          </h3>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Cerrar"
            className="press grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-soft hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        {state.status === "ok" ? (
          <div className="success-in flex flex-col items-center px-6 py-10 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-accent">
              <CircleCheck size={28} />
            </span>
            <p className="mt-5 text-base font-semibold text-ink">Tu reseña quedó registrada</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted text-pretty">
              La publicaremos en el sitio después de revisarla en nuestro panel de administración (/admin).
              Gracias por tomarte el tiempo de contarnos tu experiencia
            </p>
            <button
              type="button"
              onClick={requestClose}
              className="press mt-7 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-accent"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form action={action} className="grid gap-5 px-6 pt-5 pb-6" noValidate>
            {/* Campo trampa para bots: invisible para personas */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                No completar
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">Nombre</span>
              <input
                name="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                maxLength={80}
                autoComplete="name"
                placeholder="Tu nombre"
                aria-invalid={Boolean(fields?.nombre)}
                className={fieldClass}
              />
              {fields?.nombre && <FieldError>{fields.nombre}</FieldError>}
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-ink">
                Empresa o sitio web <span className="font-normal text-muted">(opcional)</span>
              </span>
              <input
                name="empresa"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                maxLength={120}
                autoComplete="organization"
                placeholder="Ej: Mi Negocio · minegocio.cl"
                className={fieldClass}
              />
            </label>

            <fieldset>
              <legend className="mb-1.5 block text-sm font-semibold text-ink">Calificación</legend>
              <div className="flex items-center gap-1" onMouseLeave={() => setHover(null)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label
                    key={n}
                    onMouseEnter={() => setHover(n)}
                    className="star-pick relative cursor-pointer rounded-lg p-1 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent"
                  >
                    <input
                      type="radio"
                      name="calificacion"
                      value={n}
                      checked={rating === n}
                      onChange={() => setRating(n)}
                      className="sr-only"
                      aria-label={`${n} ${n === 1 ? "estrella" : "estrellas"}`}
                    />
                    <Star
                      size={30}
                      className={`transition-[color,fill,scale] duration-150 ease-out ${
                        n <= shown ? "fill-accent text-accent" : "fill-slate-200 text-slate-200"
                      }`}
                    />
                  </label>
                ))}
                <span className="ml-2 text-sm font-medium text-muted tabular-nums">{shown} de 5</span>
              </div>
              {fields?.calificacion && <FieldError>{fields.calificacion}</FieldError>}
            </fieldset>

            <label className="block">
              <span className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-ink">
                Comentario
                <span className="text-xs font-normal text-slate-400 tabular-nums">{comentario.length}/600</span>
              </span>
              <textarea
                name="comentario"
                required
                rows={4}
                maxLength={600}
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                placeholder="¿Cómo fue trabajar con nosotros? ¿Qué te pareció tu sitio?"
                aria-invalid={Boolean(fields?.comentario)}
                className={`${fieldClass} resize-none`}
              />
              {fields?.comentario && <FieldError>{fields.comentario}</FieldError>}
            </label>

            {state.status === "error" && !fields && (
              <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {state.message}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="press inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgba(37,99,235,0.7)] hover:bg-accent-dark disabled:opacity-70"
            >
              {pending && <LoaderCircle size={16} className="animate-spin" />}
              {pending ? "Enviando…" : "Enviar reseña"}
            </button>
            <p className="-mt-2 text-center text-xs text-slate-400">
              Las reseñas se publican después de una revisión
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return <span className="mt-1.5 block text-xs font-medium text-red-600">{children}</span>;
}
