"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/auth-provider";

export default function Home() {
  const { autenticado, pronto } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!pronto) return;
    if (autenticado) router.replace("/painel");
    else router.replace("/login");
  }, [autenticado, pronto, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-600 border-t-transparent" />
    </div>
  );
}
