"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { ExternalLink, FolderOpen, LoaderCircle, LogOut, MessageSquareQuote } from "lucide-react";
import { getBrowserClient } from "@/lib/supabase";
import LoginForm from "./LoginForm";
import ProjectsManager from "./ProjectsManager";
import ReviewsManager from "./ReviewsManager";

type Tab = "proyectos" | "resenas";

export default function AdminApp() {
  const supabase = getBrowserClient();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>("proyectos");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center bg-soft text-muted">
        <LoaderCircle className="animate-spin" />
      </div>
    );
  }

  if (!session) return <LoginForm />;

  return (
    <div className="min-h-screen bg-soft">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
          <div className="flex items-center gap-2 font-bold text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent text-sm font-extrabold text-white">
              N
            </span>
            <span className="hidden sm:inline">Panel de administración</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted hover:bg-soft hover:text-ink"
            >
              Ver sitio <ExternalLink size={14} />
            </a>
            <button
              type="button"
              onClick={() => supabase.auth.signOut()}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-ink hover:bg-soft"
            >
              <LogOut size={14} /> Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10">
        <p className="text-sm text-muted">Sesión iniciada como {session.user.email}</p>

        <div className="mt-6 inline-flex rounded-full border border-slate-200 bg-white p-1" role="tablist">
          {(
            [
              { id: "proyectos", label: "Proyectos", icon: FolderOpen },
              { id: "resenas", label: "Reseñas", icon: MessageSquareQuote },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                tab === id ? "bg-ink text-white" : "text-muted hover:text-ink"
              }`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="mt-8">{tab === "proyectos" ? <ProjectsManager /> : <ReviewsManager />}</div>
      </main>
    </div>
  );
}
