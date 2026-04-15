"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const STORAGE_KEY = "gov-painel-sessao";

/** Senha fixa só para demonstração na apresentação */
export const SENHA_DEMONSTRACAO = "governador2026";

type AuthContextValue = {
  autenticado: boolean;
  entrar: (senha: string) => boolean;
  sair: () => void;
  pronto: boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [autenticado, setAutenticado] = useState(false);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    try {
      setAutenticado(sessionStorage.getItem(STORAGE_KEY) === "1");
    } finally {
      setPronto(true);
    }
  }, []);

  const entrar = useCallback((senha: string) => {
    if (senha === SENHA_DEMONSTRACAO) {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setAutenticado(true);
      return true;
    }
    return false;
  }, []);

  const sair = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAutenticado(false);
  }, []);

  return (
    <AuthContext.Provider value={{ autenticado, entrar, sair, pronto }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve estar dentro de AuthProvider");
  return ctx;
}
