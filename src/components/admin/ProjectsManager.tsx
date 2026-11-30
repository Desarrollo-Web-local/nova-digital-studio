"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, ImageOff, LoaderCircle, Pencil, Plus, Trash, Video, X } from "lucide-react";
import { getBrowserClient } from "@/lib/supabase";
import { isSupabaseImage } from "@/lib/config";
import { rubroOf } from "@/lib/rubros";
import { refreshPublicContent } from "@/app/actions";
import type { Proyecto } from "@/lib/types";
import FileUpload from "./FileUpload";
import { Field, Notice, inputClass } from "./ui";

type FormState = Omit<Proyecto, "id" | "created_at" | "embeddable">;

const emptyForm: FormState = {
  titulo: "",
  categoria: "",
  rubro: "",
  descripcion: "",
  imagen_url: "",
  url_sitio: "",
  video_url: "",
  orden: 0,
};

const nullable = (v: string | null) => (v && v.trim() ? v.trim() : null);

export default function ProjectsManager() {
  const supabase = getBrowserClient();
  const [items, setItems] = useState<Proyecto[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);
  /** La columna "rubro" se agrega con supabase/schema.sql; hasta entonces no se envía */
  const [hasRubroColumn, setHasRubroColumn] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("proyectos").select("*").order("orden", { ascending: true });
    if (error) setError(error.message);
    else {
      setItems((data ?? []) as Proyecto[]);
      setHasRubroColumn(Boolean(data?.length && "rubro" in data[0]));
    }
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

  function startNew() {
    const nextOrden = items.length ? Math.max(...items.map((i) => i.orden ?? 0)) + 1 : 1;
    setForm({ ...emptyForm, orden: nextOrden });
    setEditingId("new");
    setError(null);
  }

  function startEdit(p: Proyecto) {
    setForm({
      titulo: p.titulo,
      categoria: p.categoria ?? "",
      rubro: p.rubro ?? rubroOf(p) ?? "",
      descripcion: p.descripcion ?? "",
      imagen_url: p.imagen_url ?? "",
      url_sitio: p.url_sitio ?? "",
      video_url: p.video_url ?? "",
      orden: p.orden ?? 0,
    });
    setEditingId(p.id);
    setError(null);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      titulo: form.titulo.trim(),
      categoria: nullable(form.categoria),
      ...(hasRubroColumn ? { rubro: nullable(form.rubro ?? null) } : {}),
      descripcion: nullable(form.descripcion),
      imagen_url: nullable(form.imagen_url),
      url_sitio: nullable(form.url_sitio),
      video_url: nullable(form.video_url),
      orden: Number(form.orden) || 0,
    };

    const { error } =
      editingId === "new"
        ? await supabase.from("proyectos").insert(payload)
        : await supabase.from("proyectos").update(payload).eq("id", editingId!);

    setSaving(false);
    if (error) return setError(error.message);

    setEditingId(null);
    flash(editingId === "new" ? "Proyecto creado" : "Proyecto actualizado");
    await load();
    await refreshPublicContent();
  }

  async function setImage(id: string, url: string) {
    const { error } = await supabase.from("proyectos").update({ imagen_url: url }).eq("id", id);
    if (error) return setError(error.message);
    flash("Imagen actualizada");
    await load();
    await refreshPublicContent();
  }

  async function remove(id: string) {
    const { error } = await supabase.from("proyectos").delete().eq("id", id);
    setConfirmId(null);
    if (error) return setError(error.message);
    flash("Proyecto eliminado");
    await load();
    await refreshPublicContent();
  }

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-ink">Proyectos</h2>
          <p className="text-sm text-muted">Se muestran en el portafolio según su número de orden</p>
        </div>
        {editingId === null && (
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            <Plus size={16} /> Nuevo proyecto
          </button>
        )}
      </div>

      <div className="mt-5 space-y-3">
        {error && <Notice kind="error">{error}</Notice>}
        {ok && <Notice kind="ok">{ok}</Notice>}
      </div>

      {editingId !== null && (
        <form onSubmit={save} className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-ink">{editingId === "new" ? "Nuevo proyecto" : "Editar proyecto"}</h3>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              aria-label="Cancelar"
              className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-soft"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_140px]">
            <Field label="Título">
              <input required value={form.titulo} onChange={(e) => set("titulo", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Orden">
              <input
                type="number"
                value={form.orden}
                onChange={(e) => set("orden", Number(e.target.value))}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="mt-5 grid gap-5">
            <Field label="Categoría" hint="Tipo de sitio. Ej: E-commerce, Landing page">
              <input value={form.categoria ?? ""} onChange={(e) => set("categoria", e.target.value)} className={inputClass} />
            </Field>
            <Field
              label="Rubro"
              hint={
                hasRubroColumn
                  ? "Giro del negocio. Ej: Asesoría inmobiliaria, Diseño de interiores"
                  : "Para guardarlo, ejecuta supabase/schema.sql en Supabase (agrega la columna rubro)"
              }
            >
              <input
                value={form.rubro ?? ""}
                onChange={(e) => set("rubro", e.target.value)}
                disabled={!hasRubroColumn}
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`}
              />
            </Field>
            <Field label="Descripción">
              <textarea
                rows={3}
                value={form.descripcion ?? ""}
                onChange={(e) => set("descripcion", e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field
              label="Imagen o captura"
              hint="Sube una imagen (se guarda en el bucket media) o pega una URL pública. Recomendada si el sitio no se puede mostrar incrustado"
            >
              <div className="flex gap-2">
                <input
                  type="url"
                  value={form.imagen_url ?? ""}
                  onChange={(e) => set("imagen_url", e.target.value)}
                  placeholder="https://"
                  className={inputClass}
                />
                <FileUpload
                  accept="image/*"
                  folder="proyectos/imagenes"
                  label="Subir"
                  onUploaded={(url) => set("imagen_url", url)}
                  onError={setError}
                />
              </div>
            </Field>
            {form.imagen_url && (
              <div className="flex items-end gap-3">
                <div className="relative aspect-[16/10] w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-soft">
                  <Image
                    src={form.imagen_url}
                    alt="Vista previa"
                    fill
                    sizes="320px"
                    unoptimized={!isSupabaseImage(form.imagen_url)}
                    className="object-cover object-top"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => set("imagen_url", "")}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-muted hover:border-red-200 hover:text-red-600"
                >
                  <X size={13} /> Quitar imagen
                </button>
              </div>
            )}

            <Field label="Enlace al sitio en vivo">
              <input
                type="url"
                value={form.url_sitio ?? ""}
                onChange={(e) => set("url_sitio", e.target.value)}
                placeholder="https://"
                className={inputClass}
              />
            </Field>

            <Field label="Video demo" hint="Sube un video (mp4, webm) o pega un enlace de YouTube o Vimeo">
              <div className="flex gap-2">
                <input
                  type="url"
                  value={form.video_url ?? ""}
                  onChange={(e) => set("video_url", e.target.value)}
                  placeholder="https://"
                  className={inputClass}
                />
                <FileUpload
                  accept="video/*"
                  folder="proyectos/videos"
                  label="Subir"
                  onUploaded={(url) => set("video_url", url)}
                  onError={setError}
                />
              </div>
            </Field>
          </div>

          <div className="mt-8 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-soft"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark disabled:opacity-60"
            >
              {saving && <LoaderCircle size={15} className="animate-spin" />}
              Guardar
            </button>
          </div>
        </form>
      )}

      <div className="mt-6 space-y-3">
        {loading ? (
          <div className="grid place-items-center py-16 text-muted">
            <LoaderCircle className="animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-muted">
            Aún no hay proyectos. Crea el primero con el botón Nuevo proyecto
          </p>
        ) : (
          items.map((p) => (
            <div key={p.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 pr-4">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-soft">
                {p.imagen_url ? (
                  <Image
                    src={p.imagen_url}
                    alt=""
                    fill
                    sizes="96px"
                    unoptimized={!isSupabaseImage(p.imagen_url)}
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-slate-300">
                    <ImageOff size={18} />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-xs text-muted">
                  <span className="rounded-md bg-soft px-1.5 py-0.5 font-semibold">#{p.orden}</span>
                  <span className="truncate">{[p.categoria, rubroOf(p)].filter(Boolean).join(" · ")}</span>
                </p>
                <p className="mt-1 truncate font-semibold text-ink">{p.titulo}</p>
                <p className="mt-0.5 flex gap-3 text-xs text-muted">
                  {p.url_sitio && (
                    <a href={p.url_sitio} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                      <ExternalLink size={12} /> Sitio
                    </a>
                  )}
                  {p.video_url && (
                    <span className="inline-flex items-center gap-1">
                      <Video size={12} /> Video
                    </span>
                  )}
                </p>
              </div>

              {confirmId === p.id ? (
                <div className="flex shrink-0 items-center gap-2">
                  <span className="hidden text-sm text-muted sm:inline">¿Eliminar?</span>
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    className="rounded-full bg-red-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    Sí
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
                <div className="flex shrink-0 items-center gap-1">
                  <FileUpload
                    accept="image/*"
                    folder="proyectos/imagenes"
                    label="Imagen"
                    onUploaded={(url) => setImage(p.id, url)}
                    onError={setError}
                  />
                  <button
                    type="button"
                    onClick={() => startEdit(p)}
                    aria-label={`Editar ${p.titulo}`}
                    className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-soft hover:text-accent"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmId(p.id)}
                    aria-label={`Eliminar ${p.titulo}`}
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
