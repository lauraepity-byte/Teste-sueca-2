import { CategoryKey } from "@/lib/design-tokens";
import { cardPools } from "./cardPools";

export interface CardInstance {
  id: string;
  category: CategoryKey;
  text: string;
  number: number; // posição da carta no baralho (exibida no rodapé)
}

// Quantas cartas de cada categoria entram no baralho de uma partida.
const DECK_COMPOSITION: Record<CategoryKey, number> = {
  limao: 8,
  praia: 6,
  todoMundoBebe: 5,
  vocêBebe: 5,
  euNunca: 8,
  quemJa: 8,
  desafio: 6,
  verdade: 6,
  escolhaAlguem: 5,
  reverte: 3,
  banheiro: 2,
  escudo: 3,
  ditador: 2,
  capitao: 2,
  palavraProibida: 2,
  regra: 5,
};

/**
 * Embaralhamento Fisher-Yates — cada partida fica em uma ordem diferente.
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Sorteia `count` textos de um pool sem repetir até esgotar o pool;
// se precisar de mais que o pool tem, recomeça embaralhado.
function sortearTextos(pool: string[], count: number): string[] {
  if (pool.length === 0) return new Array(count).fill("");
  const resultado: string[] = [];
  let restante = shuffle(pool);
  while (resultado.length < count) {
    if (restante.length === 0) restante = shuffle(pool);
    resultado.push(restante.pop()!);
  }
  return resultado;
}

/**
 * Monta um baralho novo (não embaralhado entre categorias ainda) e depois
 * embaralha tudo junto — garantindo que nenhuma partida seja igual.
 */
export function buildDeck(): CardInstance[] {
  const cartas: CardInstance[] = [];
  let contador = 1;

  (Object.keys(DECK_COMPOSITION) as CategoryKey[]).forEach((categoria) => {
    const quantidade = DECK_COMPOSITION[categoria];

    if (categoria === "limao") {
      // Limão é numerado sequencialmente: "1 LIMÃO", "2 LIMÃO"...
      for (let i = 1; i <= quantidade; i++) {
        cartas.push({
          id: `limao-${i}`,
          category: "limao",
          text: `${i} LIMÃO`,
          number: contador++,
        });
      }
      return;
    }

    const textos = sortearTextos(cardPools[categoria], quantidade);
    textos.forEach((texto, i) => {
      cartas.push({
        id: `${categoria}-${i}`,
        category: categoria,
        text: texto,
        number: contador++,
      });
    });
  });

  return shuffle(cartas);
}
