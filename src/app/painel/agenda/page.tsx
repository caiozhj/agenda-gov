"use client";

import { useState } from "react";
import { BadgePrioridade, BadgeTarefa } from "@/components/badges";
import { Modal } from "@/components/modal";
import { Topbar } from "@/components/topbar";
import { tarefasMock } from "@/lib/dados-mock";

export default function AgendaPage() {
  const [modalNova, setModalNova] = useState(false);
  const [modalDetalhe, setModalDetalhe] = useState<string | null>(null);

  return (
    <>
      <Topbar
        titulo="Agenda e tarefas"
        subtitulo="Afazeres, prazos e prioridades do mandato"
      />
      <main className="flex-1 space-y-6 overflow-auto px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Registro centralizado de compromissos políticos e administrativos: decretos,
            discursos, sanções e demais demandas do gabinete.
          </p>
          <button
            type="button"
            onClick={() => setModalNova(true)}
            className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-amber-500"
          >
            + Nova tarefa
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Tarefa
                </th>
                <th className="px-6 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Prazo
                </th>
                <th className="px-6 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Prioridade
                </th>
                <th className="px-6 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Status
                </th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {tarefasMock.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    {t.titulo}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{t.prazo}</td>
                  <td className="px-6 py-4">
                    <BadgePrioridade p={t.prioridade} />
                  </td>
                  <td className="px-6 py-4">
                    <BadgeTarefa status={t.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setModalDetalhe(t.id)}
                      className="text-sm font-medium text-amber-700 hover:underline dark:text-amber-400"
                    >
                      Detalhes
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Modal
        aberto={modalNova}
        aoFechar={() => setModalNova(false)}
        titulo="Registrar nova tarefa"
        rodape={
          <>
            <button
              type="button"
              onClick={() => setModalNova(false)}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm dark:border-slate-600"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => setModalNova(false)}
              className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Salvar (protótipo)
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Título</label>
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">Prazo</label>
              <input type="date" className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Prioridade</label>
              <select className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800">
                <option>Alta</option>
                <option>Média</option>
                <option>Baixa</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Observações</label>
            <textarea
              rows={3}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-800"
              placeholder="Detalhes para a equipe..."
            />
          </div>
        </div>
      </Modal>

      <Modal
        aberto={!!modalDetalhe}
        aoFechar={() => setModalDetalhe(null)}
        titulo="Detalhe da tarefa"
        rodape={
          <button
            type="button"
            onClick={() => setModalDetalhe(null)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white dark:bg-amber-600"
          >
            Fechar
          </button>
        }
      >
        {modalDetalhe && (
          <div className="space-y-2 text-sm">
            {(() => {
              const t = tarefasMock.find((x) => x.id === modalDetalhe)!;
              return (
                <>
                  <p>
                    <span className="font-medium text-slate-600 dark:text-slate-400">
                      Título:
                    </span>{" "}
                    {t.titulo}
                  </p>
                  <p>
                    <span className="font-medium text-slate-600 dark:text-slate-400">
                      Prazo:
                    </span>{" "}
                    {t.prazo}
                  </p>
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-slate-600 dark:text-slate-400">
                      Status:
                    </span>
                    <BadgeTarefa status={t.status} />
                    <BadgePrioridade p={t.prioridade} />
                  </p>
                  <p className="pt-2 text-slate-600 dark:text-slate-400">
                    No protótipo, o histórico de tramitação e anexos apareceriam aqui.
                  </p>
                </>
              );
            })()}
          </div>
        )}
      </Modal>
    </>
  );
}
