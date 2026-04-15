"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-provider";

export function Topbar({ titulo, subtitulo }: { titulo: string; subtitulo?: string }) {
  const { sair } = useAuth();
  const router = useRouter();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white/80 px-8 py-5 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {titulo}
        </h1>
        {subtitulo && (
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{subtitulo}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-slate-600 sm:inline dark:text-slate-300">
          Governador(a) do Estado
        </span>
        <button
          type="button"
          onClick={() => {
            sair();
            router.push("/login");
          }}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
