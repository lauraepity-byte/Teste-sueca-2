"use client";

import { useRouter } from "next/navigation";

interface HeaderProps {
  title: string;
}

/**
 * Cabeçalho padrão das telas secundárias (Regras, Créditos, Configurações,
 * Cadastro de Jogadores). Botão de voltar + título em fonte "caneta".
 */
export default function Header({ title }: HeaderProps) {
  const router = useRouter();

  return (
    <header className="flex items-center gap-3 px-4 py-4">
      <button
        onClick={() => router.back()}
        aria-label="Voltar"
        className="sketch-border w-11 h-11 flex items-center justify-center bg-paper text-xl"
      >
        ←
      </button>
      <h1 className="font-hand text-4xl">{title}</h1>
    </header>
  );
}
