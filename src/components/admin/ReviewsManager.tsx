"use client";

import { useCallback, useEffect, useState } from "react";
import { Eye, EyeOff, LoaderCircle, Plus, Star, Trash } from "lucide-react";
import { getBrowserClient } from "@/lib/supabase";
import { refreshPublicContent } from "@/app/actions";
import type { Resena } from "@/lib/types";
import { Field, Notice, inputClass } from "./ui";

export default function ReviewsManager() {
  const supabase = getBrowserClient();
  const [items, setItems] = useState<Resena[]>([]);
  const [loading, setLoading] = useState(true);
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [comentario, setComentario] = useState("");
  const [calificacion, setCalificacion] = useState(5);
  const [visible, setVisible] = useState(true);
  const [saving, setSaving] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("resenas").select("*").order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setItems((data ?? []) as Resena[]);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial desde Supabase
    load();
  }, [load]);

  function flash(msg: string) {
    setOk(msg);
    setTimeout(() => setOk(null), 3000);
  }

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const { error } = await supabase
      .from("resenas")
      .insert({
        cliente_nombre: nombre.trim(),
        nombre: nombre.trim(),
        empresa: empresa.trim() || null,
        comentario: comentario.trim(),
        calificacion,
        visible,
      });
    setSaving(false);
    if (error) return setError(error.message);
    setNombre("");
    setEmpresa("");
    setComentario("");
    setCalificacion(5);
    setVisible(true);
    flash("Reseña creada");
    await load();
    await refreshPublicContent();
  }

  async function toggle(r: Resena) {
    setItems((list) => list.map((i) => (i.id === r.id ? { ...i, visible: !r.visible } : i)));
    const { error } = await supabase.from("resenas").update({ visible: !r.visible }).eq("id", r.id);
    if (error) {
      setError(error.message);
      await load();
      return;
    }
    await refreshPublicContent();
  }

  async function remove(id: string) {
    const { error } = await supabase.from("resenas").delete().eq("id", id);
    setConfirmId(null);
    if (error) return setError(error.message);
    flash("Reseña eliminada");
    await load();
    await refreshPublicContent();
  }

  return (
    <section>
      <h2 className="text-xl font-extrabold tracking-tight text-ink">Reseñas</h2>
      <p className="text-sm text-muted">Solo las reseñas visibles aparecen en el sitio. Las que envían los clientes llegan ocultas: revísalas y presiona el ojo para publicarlas</p>

      <form onSubmit={create} className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="font-bold text-ink">Nueva reseña</h3>
        <div className="mt-5 grid gap-5">
          <Field label="Nombre del cliente">
            <input required value={nombre} onChange={(e) => setNombre(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Empresa o sitio web (opcional)">
            <input value={empresa} onChange={(e) => setEmpresa(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Comentario">
            <textarea
              required
              rows={3}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              className={inputClass}
            />
          </Field>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-ink">Calificación</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCalificacion(n)}
                    aria-label={`${n} estrellas`}
                    className="rounded p-0.5"
                  >
                    <Star
                      size={24}
                      className={n <= calificacion ? "fill-accent text-accent" : "fill-slate-200 text-slate-200"}
                    />
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
              <input
                type="checkbox"
                checked={visible}
                onChange={(e) => setVisible(e.target.checked)}
                className="h-4 w-4 accent-accent"
              />
              Visible en el sitio
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark disabled:opacity-60"
          >
            {saving ? <LoaderCircle size={15} className="animate-spin" /> : <Plus size={15} />}
            Agregar reseña
          </button>
        </div>
      </form>

      <div className="mt-5 space-y-3">
        {error && <Notice kind="error">{error}</Notice>}
        {ok && <Notice kind="ok">{ok}</Notice>}
      </div>

      <div className="mt-6 space-y-3">
        {loading ? (
          <div className="grid place-items-center py-16 text-muted">
            <LoaderCircle className="animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-muted">
            Aún no hay reseñas
          </p>
        ) : (
          items.map((r) => (
            <div
              key={r.id}
              className={`flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-opacity ${
                r.visible ? "" : "opacity-60"
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-semibold text-ink">{r.cliente_nombre || r.nombre}</p>
                  {r.empresa && <p className="text-sm text-muted">{r.empresa}</p>}
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={13}
                        className={n <= r.calificacion ? "fill-accent text-accent" : "fill-slate-200 text-slate-200"}
                      />
                    ))}
                  </div>
                  {!r.visible && (
                    <span className="rounded-md bg-soft px-1.5 py-0.5 text-xs font-semibold text-muted">Oculta · pendiente de revisión</span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.comentario}</p>
              </div>

              {confirmId === r.id ? (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => remove(r.id)}
                    className="rounded-full bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    Eliminar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(null)}
                    className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-semibold text-ink"
                  >
                    No
                  </button>
                </div>
              ) : (
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => toggle(r)}
                    aria-label={r.visible ? "Ocultar reseña" : "Mostrar reseña"}
                    title={r.visible ? "Ocultar" : "Mostrar"}
                    className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-soft hover:text-accent"
                  >
                    {r.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(r.id)}
                    aria-label="Eliminar reseña"
                    className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash size={16} />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
