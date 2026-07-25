"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";

/**
 * Error boundary do App Router. Se qualquer tela quebrar em produção,
 * cai aqui em vez de mostrar tela branca — com opção de tentar de novo
 * ou voltar pro início (que também reseta o estado da partida).
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log local — trocar por um serviço de monitoramento (Sentry etc.) em produção.
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 text-center">
      <span className="text-6xl">🍋💥</span>
      <h1 className="font-hand text-4xl">Ops, a carta escorregou...</h1>
      <p className="font-rounded text-ink-soft max-w-xs">
        Algo deu errado. Tenta de novo — se persistir, comece um novo jogo.
      </p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Button onClick={reset}>🔄 Tentar de novo</Button>
        <Button variant="secondary" onClick={() => (window.location.href = "/")}>
          🏠 Início
        </Button>
      </div>
    </main>
  );
}
