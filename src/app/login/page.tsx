"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SENHA_DEMONSTRACAO, useAuth } from "@/contexts/auth-provider";

export default function LoginPage() {
  const { entrar, autenticado, pronto } = useAuth();
  const router = useRouter();
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(false);

  useEffect(() => {
    if (!pronto || !autenticado) return;
    router.replace("/painel");
  }, [autenticado, pronto, router]);

  if (!pronto) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  if (autenticado) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
      </div>
    );
  }

  function aoEnviar(e: React.FormEvent) {
    e.preventDefault();
    setErro(false);
    if (entrar(senha)) {
      router.push("/painel");
    } else {
      setErro(true);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 px-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative w-full max-w-md rounded-3xl border border-slate-700/80 bg-slate-900/90 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-6 flex justify-center">
            <Image
              src="/logo.jpeg"
              alt="Logomarca institucional"
              width={96}
              height={96}
              className="h-24 w-24 rounded-full border-4 border-amber-500/90 bg-white object-contain p-2 shadow-lg"
              priority
              unoptimized
            />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500/90">
            Governo do Estado
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-white">
            Gabinete do Governador
          </h1>
          <p className="mt-2 max-w-sm text-sm text-slate-400">
            Acesso restrito ao painel executivo de agenda, despachos e gestão
            institucional.
          </p>
        </div>

        <form onSubmit={aoEnviar} className="space-y-5">
          <div>
            <label
              htmlFor="usuario"
              className="mb-1.5 block text-sm font-medium text-slate-300"
            >
              Usuário
            </label>
            <input
              id="usuario"
              type="text"
              autoComplete="username"
              defaultValue="governador"
              className="w-full rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="Identificação"
            />
          </div>
          <div>
            <label
              htmlFor="senha"
              className="mb-1.5 block text-sm font-medium text-slate-300"
            >
              Senha
            </label>
            <input
              id="senha"
              type="password"
              autoComplete="current-password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
              placeholder="••••••••"
            />
          </div>
          {erro && (
            <p className="text-sm text-red-400" role="alert">
              Senha incorreta. Para a demonstração, use a senha configurada no
              sistema.
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-xl bg-amber-600 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Entrar no painel
          </button>
        </form>

        <p className="mt-6 rounded-xl bg-slate-800/60 px-4 py-3 text-center text-xs leading-relaxed text-slate-400">
          <span className="font-medium text-amber-500/90">Demonstração:</span>{" "}
          senha de acesso{" "}
          <code className="rounded bg-slate-900 px-1.5 py-0.5 text-amber-300">
            {SENHA_DEMONSTRACAO}
          </code>
          . Substitua{" "}
          <code className="text-slate-500">public/logo.jpeg</code> quando quiser
          trocar a imagem.
        </p>
      </div>
    </div>
  );
}
