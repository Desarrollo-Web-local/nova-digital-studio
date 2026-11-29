"use client";

import { useRef, useState } from "react";
import { LoaderCircle, Upload } from "lucide-react";
import { getBrowserClient, MEDIA_BUCKET } from "@/lib/supabase";

/** Sube un archivo al bucket "media" y devuelve su URL pública */
export default function FileUpload({
  accept,
  folder,
  label,
  onUploaded,
  onError,
}: {
  accept: string;
  folder: string;
  label: string;
  onUploaded: (url: string) => void;
  onError: (msg: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const supabase = getBrowserClient();
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
    const base = file.name
      .replace(/\.[^.]+$/, "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .slice(0, 40);
    const path = `${folder}/${Date.now()}-${base}.${ext}`;

    const { error } = await supabase.storage
      .from(MEDIA_BUCKET)
      .upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });

    if (error) {
      onError(`No se pudo subir el archivo: ${error.message}`);
    } else {
      const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);
      onUploaded(data.publicUrl);
    }

    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <>
      <input ref={inputRef} type="file" accept={accept} onChange={handleChange} className="hidden" />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
      >
        {uploading ? <LoaderCircle size={15} className="animate-spin" /> : <Upload size={15} />}
        {uploading ? "Subiendo" : label}
      </button>
    </>
  );
}
