"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface SettingsContextValue {
  somLigado: boolean;
  modoCaos: boolean;
  setSomLigado: (v: boolean) => void;
  setModoCaos: (v: boolean) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);
const STORAGE_KEY = "dois-casais-e-meio:config";

export function SettingsProvider({ children }: { children: ReactNode }) {
  // Valores padrão — carregados do localStorage após montar (evita
  // divergência entre servidor e cliente no Next.js).
  const [somLigado, setSomLigadoState] = useState(true);
  const [modoCaos, setModoCaosState] = useState(false);

  useEffect(() => {
    try {
      const salvo = window.localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        const { somLigado, modoCaos } = JSON.parse(salvo);
        setSomLigadoState(somLigado);
        setModoCaosState(modoCaos);
      }
    } catch {
      // localStorage indisponível (modo privado etc) — segue com os padrões
    }
  }, []);

  function persistir(next: { somLigado: boolean; modoCaos: boolean }) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignora falha de storage
    }
  }

  function setSomLigado(v: boolean) {
    setSomLigadoState(v);
    persistir({ somLigado: v, modoCaos });
  }

  function setModoCaos(v: boolean) {
    setModoCaosState(v);
    persistir({ somLigado, modoCaos: v });
  }

  return (
    <SettingsContext.Provider value={{ somLigado, modoCaos, setSomLigado, setModoCaos }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings precisa ser usado dentro de <SettingsProvider>");
  return ctx;
}
