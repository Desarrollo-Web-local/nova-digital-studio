"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmailButton({
  email,
  className = "",
  variant = "light",
}: {
  email: string;
  className?: string;
  variant?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Respaldo para navegadores sin Clipboard API
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Correo copiado" : `Copiar ${email}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${
        variant === "dark"
          ? copied
            ? "border-accent bg-accent/15 text-white"
            : "border-white/15 text-white hover:border-white/30 hover:bg-white/5"
          : copied
            ? "border-accent bg-blue-50 text-accent"
            : "border-slate-200 bg-white text-ink hover:border-slate-300 hover:bg-soft"
      } ${className}`}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? "Copiado" : "Copiar correo"}
      <span className="sr-only" aria-live="polite">
        {copied ? "Correo copiado al portapapeles" : ""}
      </span>
    </button>
  );
}
