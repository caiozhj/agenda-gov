"use client";

import { useState } from "react";
import { Modal } from "@/components/modal";
import { Topbar } from "@/components/topbar";
import { diariasMock } from "@/lib/dados-mock";

export default function DiariasPage() {
  const [modal, setModal] = useState(false);

  return (
    <>
      <Topbar
        titulo="Controle de diárias"
        subtitulo="Deslocamentos, valores estimados e vínculo com processo administrativo"
      />
      <main className="flex-1 space-y-6 overflow-auto px-8 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Visão sintética para o governador acompanhar viagens oficiais da equipe e
            limites orçamentários (valores ilustrativos).
          </p>
          <button
            type="button"
            onClick={() => setModal(true)}
            className="shrink-0 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-amber-500"
          >
            + Solicitar lançamento
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-500">Total estimado (lista)</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
              R$ 3.230,00
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-500">Processos ativos</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
              {diariasMock.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm text-slate-500">Dias acumulados</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
              {diariasMock.reduce((a, d) => a + d.dias, 0)} dias
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-3 font-semibold">Servidor / função</th>
                <th className="px-6 py-3 font-semibold">Destino</th>
                <th className="px-6 py-3 font-semibold">Dias</th>
                <th className="px-6 py-3 font-semibold">Valor</th>
                <th className="px-6 py-3 font-semibold">Processo SEI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {diariasMock.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    {d.servidor}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{d.destino}</td>
                  <td className="px-6 py-4">{d.dias}</td>
                  <td className="px-6 py-4 font-mono">{d.valor}</td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{d.processo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Modal
        aberto={modal}
        aoFechar={() => setModal(false)}
        titulo="Novo lançamento de diária"
        rodape={
          <>
            <button
              type="button"
              onClick={() => setModal(false)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm dark:border-slate-600"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => setModal(false)}
              className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Enviar para análise
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Servidor</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Destino e motivo</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Quantidade de dias</label>
              <input type="number" min={1} className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Valor estimado</label>
              <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
