"use client";

import { useState } from "react";
import { Modal } from "@/components/modal";
import { Topbar } from "@/components/topbar";
import { atendimentosMock } from "@/lib/dados-mock";

function canalLabel(c: (typeof atendimentosMock)[0]["canal"]) {
  if (c === "presencial") return "Presencial";
  if (c === "telefone") return "Telefone";
  return "Ofício";
}

export default function AtendimentosPage() {
  const [novo, setNovo] = useState(false);

  return (
    <>
      <Topbar
        titulo="Lista de atendimentos"
        subtitulo="Demandas de cidadãos e entidades encaminhadas ao gabinete"
      />
      <main className="flex-1 space-y-6 overflow-auto px-8 py-8">
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => setNovo(true)}
            className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-amber-500"
          >
            + Registrar atendimento
          </button>
        </div>

        <div className="space-y-4">
          {atendimentosMock.map((a) => (
            <article
              key={a.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{a.cidadao}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{a.assunto}</p>
                </div>
                <div className="text-right text-sm">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {canalLabel(a.canal)}
                  </span>
                  <p className="mt-2 text-xs text-slate-500">{a.data}</p>
                </div>
              </div>
              <p className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                <span className="font-medium text-amber-800 dark:text-amber-400">
                  Encaminhamento:
                </span>{" "}
                {a.encaminhamento}
              </p>
            </article>
          ))}
        </div>
      </main>

      <Modal
        aberto={novo}
        aoFechar={() => setNovo(false)}
        titulo="Registrar atendimento"
        rodape={
          <>
            <button
              type="button"
              onClick={() => setNovo(false)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm dark:border-slate-600"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => setNovo(false)}
              className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Salvar registro
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Requerente / entidade</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Assunto</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Canal</label>
            <select className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800">
              <option>Presencial</option>
              <option>Telefone</option>
              <option>Ofício</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Encaminhamento</label>
            <textarea rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
        </div>
      </Modal>
    </>
  );
}
