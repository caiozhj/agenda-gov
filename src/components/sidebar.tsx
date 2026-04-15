"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/painel", label: "Visão geral", icone: "◆" },
  { href: "/painel/agenda", label: "Agenda e tarefas", icone: "▣" },
  { href: "/painel/reunioes", label: "Reuniões", icone: "◎" },
  { href: "/painel/despachos", label: "Despachos", icone: "▤" },
  { href: "/painel/diarias", label: "Diárias", icone: "₪" },
  { href: "/painel/atendimentos", label: "Atendimentos", icone: "☷" },
  { href: "/painel/pendentes", label: "Pendentes", icone: "!" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-950 text-slate-100">
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-amber-600/80 bg-white">
          <Image
            src="/logo.jpeg"
            alt="Brasão / logomarca"
            width={48}
            height={48}
            className="h-full w-full object-contain p-1"
            unoptimized
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium uppercase tracking-wider text-amber-500/90">
            Gabinete do Governador
          </p>
          <p className="truncate text-sm font-semibold">Painel executivo</p>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 p-3">
        {links.map((l) => {
          const ativo =
            l.href === "/painel"
              ? pathname === "/painel"
              : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                ativo
                  ? "bg-amber-600/20 text-amber-400"
                  : "text-slate-400 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <span className="w-5 text-center opacity-80">{l.icone}</span>
              {l.label}
            </Link>
          );
        })}
      </nav>
      <p className="border-t border-slate-800 px-5 py-4 text-[10px] leading-relaxed text-slate-500">
        Protótipo para apresentação · dados fictícios
      </p>
    </aside>
  );
}
