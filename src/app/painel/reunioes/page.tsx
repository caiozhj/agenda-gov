"use client";

import { useState } from "react";
import { Modal } from "@/components/modal";
import { Topbar } from "@/components/topbar";
import { reunioesMock } from "@/lib/dados-mock";

export default function ReunioesPage() {
  const [nova, setNova] = useState(false);

  return (
    <>
      <Topbar titulo="Reuniões" subtitulo="Compromissos institucionais e agendas conjuntas" />
      <main className="flex-1 space-y-6 overflow-auto px-8 py-8">
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => setNova(true)}
            className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-amber-500"
          >
            + Agendar reunião
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reunioesMock.map((r) => (
            <article
              key={r.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-mono text-amber-700 dark:text-amber-500">
                {r.data} · {r.hora}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {r.titulo}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium">Local:</span> {r.local}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium">Participantes:</span> {r.participantes}
              </p>
            </article>
          ))}
        </div>
      </main>

      <Modal
        aberto={nova}
        aoFechar={() => setNova(false)}
        titulo="Nova reunião"
        rodape={
          <>
            <button
              type="button"
              onClick={() => setNova(false)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm dark:border-slate-600"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => setNova(false)}
              className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Confirmar
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Título</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Data</label>
              <input type="date" className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Hora</label>
              <input type="time" className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Local</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Participantes</label>
            <textarea rows={2} className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
        </div>
      </Modal>
    </>
  );
}
