import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  color?: string; // hex vindo de design-tokens
  className?: string;
}

/**
 * Badge pequeno e arredondado, usado para mostrar status persistentes
 * no topo da tela: Capitão atual, Palavra Proibida, Regra ativa,
 * jogador com Escudo, jogador com o Banheiro.
 */
export default function Badge({ children, color = "#FFE066", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 border-2 border-ink rounded-full
        px-3 py-1 text-sm font-rounded font-semibold shadow-soft ${className}`}
      style={{ backgroundColor: color }}
    >
      {children}
    </span>
  );
}
