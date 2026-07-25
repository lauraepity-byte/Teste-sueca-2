import Badge from "./Badge";

/**
 * Status persistentes que ficam visíveis durante a partida.
 * ⚠️ Nesta etapa (Telas) os dados são mockados via props com valores de
 * exemplo. Na Etapa 3 (Lógica do jogo) isso vai ler do estado real da
 * partida (contexto/store).
 */
interface TopStatusBarProps {
  capitao?: string;
  palavraProibida?: string;
  regraAtiva?: string;
  jogadorBanheiro?: string;
}

export default function TopStatusBar({
  capitao,
  palavraProibida,
  regraAtiva,
  jogadorBanheiro,
}: TopStatusBarProps) {
  const hasAny = capitao || palavraProibida || regraAtiva || jogadorBanheiro;
  if (!hasAny) return null;

  return (
    <div className="flex flex-wrap gap-2 justify-center px-4 py-2">
      {capitao && <Badge color="#1B3A6B">🫡 Capitão: {capitao}</Badge>}
      {palavraProibida && (
        <Badge color="#1A1A1A">
          <span className="text-white">🤐 Proibida: {palavraProibida}</span>
        </Badge>
      )}
      {regraAtiva && <Badge color="#E8DCC4">📜 {regraAtiva}</Badge>}
      {jogadorBanheiro && <Badge color="#B08463">🚽 {jogadorBanheiro}</Badge>}
    </div>
  );
}
