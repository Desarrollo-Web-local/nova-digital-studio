"use client";

import { useState } from "react";
import { Lock, LoaderCircle } from "lucide-react";
import { getBrowserClient } from "@/lib/supabase";
import { Field, Notice, inputClass } from "./ui";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await getBrowserClient().auth.signInWithPassword({ email, password });
    if (error) setError("Correo o contraseña incorrectos");
    setLoading(false);
  }

  return (
    <div className="grid min-h-screen place-items-center bg-soft px-5">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-accent">
          <Lock size={20} />
        </span>
        <h1 className="mt-5 text-xl font-extrabold tracking-tight text-ink">Panel de administración</h1>
        <p className="mt-1 text-sm text-muted">Nova Digital Studio</p>

        <div className="mt-8 space-y-4">
          <Field label="Correo">
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Contraseña">
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </Field>
          {error && <Notice kind="error">{error}</Notice>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
        >
          {loading && <LoaderCircle size={16} className="animate-spin" />}
          Ingresar
        </button>
      </form>
    </div>
  );
}
