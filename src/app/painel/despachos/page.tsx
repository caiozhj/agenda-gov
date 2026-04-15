"use client";

import { useState } from "react";
import { Modal } from "@/components/modal";
import { Topbar } from "@/components/topbar";
import { despachosMock } from "@/lib/dados-mock";

function situacaoLabel(s: (typeof despachosMock)[0]["situacao"]) {
  if (s === "assinado") return "Assinado";
  if (s === "enviado") return "Enviado";
  return "Rascunho";
}

export default function DespachosPage() {
  const [novo, setNovo] = useState(false);

  return (
    <>
      <Topbar
        titulo="Despachos"
        subtitulo="Ofícios, encaminhamentos e comunicações internas do gabinete"
      />
      <main className="flex-1 space-y-6 overflow-auto px-8 py-8">
        <div className="flex flex-wrap justify-end">
          <button
            type="button"
            onClick={() => setNovo(true)}
            className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-amber-500"
          >
            + Novo despacho
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-3 font-semibold">Número</th>
                <th className="px-6 py-3 font-semibold">Assunto</th>
                <th className="px-6 py-3 font-semibold">Destino</th>
                <th className="px-6 py-3 font-semibold">Data</th>
                <th className="px-6 py-3 font-semibold">Situação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {despachosMock.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-400">
                    {d.numero}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    {d.assunto}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{d.destino}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{d.data}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        d.situacao === "assinado"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200"
                          : d.situacao === "enviado"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {situacaoLabel(d.situacao)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Modal
        aberto={novo}
        aoFechar={() => setNovo(false)}
        titulo="Novo despacho"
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
              Gerar rascunho
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Assunto</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Órgão de destino</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Texto do despacho</label>
            <textarea
              rows={5}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800"
              placeholder="Corpo do documento..."
            />
          </div>
        </div>
      </Modal>
    </>
  );
}
