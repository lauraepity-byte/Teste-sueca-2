/**
 * Eventos aleatórios do 🎲 MODO CAOS. Disparados com chance pequena a cada
 * carta, quando o modo está ativado nas Configurações.
 */
export const chaosEvents: string[] = [
  "Todo mundo troca de lugar!",
  "Quem está de boné bebe.",
  "O mais alto do grupo bebe.",
  "O mais baixo do grupo bebe.",
  "Quem está de preto bebe.",
  "Quem chegou por último na festa bebe.",
  "Todos brindam agora!",
  "Quem estiver de celular na mão bebe.",
];

export function sortearEventoCaos(): string {
  return chaosEvents[Math.floor(Math.random() * chaosEvents.length)];
}
