interface PlayerChipProps {
  name: string;
  onRemove: () => void;
}

/**
 * "Etiqueta" de jogador cadastrado. Mostra o nome e um X para excluir.
 * Usada na tela de Cadastro de Jogadores.
 */
export default function PlayerChip({ name, onRemove }: PlayerChipProps) {
  return (
    <div
      className="flex items-center gap-2 border-2 border-ink rounded-full
        bg-paper-soft px-4 py-2 font-rounded font-semibold shadow-soft"
    >
      <span>{name}</span>
      <button
        onClick={onRemove}
        aria-label={`Remover ${name}`}
        className="w-5 h-5 rounded-full bg-desafio text-white text-xs
          flex items-center justify-center leading-none"
      >
        ✕
      </button>
    </div>
  );
}
