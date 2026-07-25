"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

/**
 * Página 404 — mantém a identidade visual em vez do padrão genérico do Next.
 */
export default function NotFound() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 text-center">
      <span className="text-6xl">🍋❓</span>
      <h1 className="font-hand text-4xl">Essa carta não existe...</h1>
      <p className="font-rounded text-ink-soft max-w-xs">
        A página que você procurou não foi encontrada.
      </p>
      <Button onClick={() => router.push("/")}>🏠 Voltar ao início</Button>
    </main>
  );
}
