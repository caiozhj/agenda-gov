import Link from "next/link";
import { BadgePrioridade, BadgeTarefa } from "@/components/badges";
import { Topbar } from "@/components/topbar";
import { tarefasMock } from "@/lib/dados-mock";

export default function PendentesPage() {
  const lista = tarefasMock.filter((t) => t.status !== "concluida");

  return (
    <>
      <Topbar
        titulo="Pendências"
        subtitulo="Itens que exigem decisão ou acompanhamento direto"
      />
      <main className="flex-1 space-y-6 overflow-auto px-8 py-8">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Consolidação automática das tarefas com status{" "}
          <em>pendente</em> ou <em>em andamento</em>.{" "}
          <Link href="/painel/agenda" className="font-medium text-amber-700 hover:underline dark:text-amber-400">
            Ir para agenda completa
          </Link>
        </p>

        <ul className="space-y-3">
          {lista.map((t) => (
            <li
              key={t.id}
              className="flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{t.titulo}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Prazo: {t.prazo}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <BadgePrioridade p={t.prioridade} />
                <BadgeTarefa status={t.status} />
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
