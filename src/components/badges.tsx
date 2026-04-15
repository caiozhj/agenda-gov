import type { StatusTarefa } from "@/lib/dados-mock";

const mapaTarefa: Record<StatusTarefa, string> = {
  pendente: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  em_andamento: "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-200",
  concluida: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200",
};

const labelTarefa: Record<StatusTarefa, string> = {
  pendente: "Pendente",
  em_andamento: "Em andamento",
  concluida: "Concluída",
};

export function BadgeTarefa({ status }: { status: StatusTarefa }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${mapaTarefa[status]}`}
    >
      {labelTarefa[status]}
    </span>
  );
}

export function BadgePrioridade({ p }: { p: "alta" | "media" | "baixa" }) {
  const cls =
    p === "alta"
      ? "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200"
      : p === "media"
        ? "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200"
        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400";
  const lab = p === "alta" ? "Alta" : p === "media" ? "Média" : "Baixa";
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${cls}`}>
      {lab}
    </span>
  );
}
