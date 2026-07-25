import { ReactNode } from "react";
import { categoryColors, CategoryKey } from "@/lib/design-tokens";

interface CardProps {
  category: CategoryKey;
  text: string;
  number?: number;
  illustration?: ReactNode; // slot para ilustração estilo Bento Cake (etapa 3)
}

/**
 * Carta principal do jogo. Ocupa praticamente toda a tela (definido pelo
 * componente pai/tela). Estrutura: topo (emoji + categoria), centro
 * (ilustração), rodapé (texto + número).
 */
export default function Card({ category, text, number, illustration }: CardProps) {
  const cat = categoryColors[category];

  return (
    <div
      className="sketch-border flex flex-col justify-between w-full h-full max-w-sm mx-auto p-6"
      style={{ backgroundColor: cat.bg, color: cat.ink }}
    >
      {/* Topo: emoji + nome da categoria */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-5xl">{cat.emoji}</span>
        <span className="font-hand text-3xl">{cat.name}</span>
      </div>

      {/* Centro: ilustração estilo Bento Cake (placeholder por enquanto) */}
      <div className="flex-1 flex items-center justify-center">
        {illustration ?? (
          <div className="w-40 h-40 rounded-full border-2 border-dashed border-current opacity-40" />
        )}
      </div>

      {/* Rodapé: texto da carta + número */}
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="font-hand text-2xl leading-snug">{text}</p>
        {number !== undefined && (
          <span className="font-rounded text-xs opacity-70">Carta #{number}</span>
        )}
      </div>
    </div>
  );
}
