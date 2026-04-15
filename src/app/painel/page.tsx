import Link from "next/link";
import { Topbar } from "@/components/topbar";
import {
  atendimentosMock,
  despachosMock,
  diariasMock,
  reunioesMock,
  tarefasMock,
} from "@/lib/dados-mock";

export default function PainelInicio() {
  const pendentes = tarefasMock.filter((t) => t.status !== "concluida").length;
  const reuniaoProx = reunioesMock[0];

  return (
    <>
      <Topbar
        titulo="Visão geral"
        subtitulo="Resumo da agenda institucional e indicadores do dia"
      />
      <main className="flex-1 space-y-8 overflow-auto px-8 py-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Link
            href="/painel/pendentes"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Tarefas pendentes
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
              {pendentes}
            </p>
            <p className="mt-2 text-xs text-amber-700 group-hover:underline dark:text-amber-400">
              Ver pendentes →
            </p>
          </Link>
          <Link
            href="/painel/reunioes"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Próxima reunião
            </p>
            <p className="mt-2 line-clamp-2 text-lg font-semibold text-slate-900 dark:text-white">
              {reuniaoProx.titulo}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {reuniaoProx.data} · {reuniaoProx.hora}
            </p>
          </Link>
          <Link
            href="/painel/despachos"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Despachos em tramitação
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
              {despachosMock.filter((d) => d.situacao !== "enviado").length}
            </p>
            <p className="mt-2 text-xs text-amber-700 group-hover:underline dark:text-amber-400">
              Abrir despachos →
            </p>
          </Link>
          <Link
            href="/painel/atendimentos"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Atendimentos (hoje)
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">
              {atendimentosMock.filter((a) => a.data === "2026-04-15").length}
            </p>
            <p className="mt-2 text-xs text-amber-700 group-hover:underline dark:text-amber-400">
              Ver lista →
            </p>
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Diárias em análise
              </h2>
              <Link
                href="/painel/diarias"
                className="text-sm font-medium text-amber-700 hover:underline dark:text-amber-400"
              >
                Controle completo
              </Link>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {diariasMock.map((d) => (
                <li key={d.id} className="px-6 py-4">
                  <p className="font-medium text-slate-900 dark:text-white">{d.servidor}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{d.destino}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {d.dias} dias · {d.valor} · {d.processo}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Últimos despachos
              </h2>
              <Link
                href="/painel/despachos"
                className="text-sm font-medium text-amber-700 hover:underline dark:text-amber-400"
              >
                Todos
              </Link>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {despachosMock.map((d) => (
                <li key={d.id} className="px-6 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-slate-500">{d.numero}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        d.situacao === "assinado"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200"
                          : d.situacao === "enviado"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {d.situacao}
                    </span>
                  </div>
                  <p className="mt-1 font-medium text-slate-900 dark:text-white">{d.assunto}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    → {d.destino}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
