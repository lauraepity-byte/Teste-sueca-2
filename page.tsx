import Header from "@/components/layout/Header";
import Badge from "@/components/ui/Badge";

const mecanicasEspeciais = [
  { emoji: "🚽", nome: "Banheiro", texto: "Só quem tem essa carta pode ir ao banheiro. Passa pro próximo quando sair outra." },
  { emoji: "🛡️", nome: "Escudo", texto: "Protege de uma penalidade. Some depois de usado." },
  { emoji: "👑", nome: "Ditador", texto: "Cria uma regra na hora. Vale até sair outro Ditador." },
  { emoji: "🤐", nome: "Palavra Proibida", texto: "Ninguém pode falar essa palavra. Quem falar, bebe." },
  { emoji: "📜", nome: "Regra", texto: "Uma regra aleatória entra em vigor até a próxima carta Regra." },
  { emoji: "🫡", nome: "Capitão", texto: "Comanda a rodada até sair outro Capitão." },
];

/**
 * TELA DE REGRAS — conteúdo estático explicando categorias e mecânicas.
 */
export default function RegrasPage() {
  return (
    <main className="min-h-screen pb-10">
      <Header title="Regras" />

      <div className="px-4 max-w-md mx-auto flex flex-col gap-6">
        <section>
          <h2 className="font-hand text-2xl mb-2">Como jogar</h2>
          <p className="font-rounded text-ink-soft leading-relaxed">
            Cadastre a galera, embaralhe e virem as cartas em roda. Cada
            categoria manda uma ação diferente — de brindes bobos a
            confissões constrangedoras. Sem juiz, sem trapaça, só diversão.
          </p>
        </section>

        <section>
          <h2 className="font-hand text-2xl mb-2">Mecânicas especiais</h2>
          <div className="flex flex-col gap-3">
            {mecanicasEspeciais.map((m) => (
              <div key={m.nome} className="flex gap-3 items-start">
                <Badge color="#FFE066">{m.emoji}</Badge>
                <p className="font-rounded text-sm">
                  <span className="font-bold">{m.nome}:</span> {m.texto}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-hand text-2xl mb-2">🎲 Modo Caos</h2>
          <p className="font-rounded text-ink-soft leading-relaxed">
            Ative nas Configurações e, a qualquer momento, eventos aleatórios
            podem interromper a partida — todo mundo troca de lugar, o mais
            alto bebe, todos brindam, e outras zoeiras.
          </p>
        </section>
      </div>
    </main>
  );
}
