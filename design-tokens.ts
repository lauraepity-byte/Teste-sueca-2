/**
 * DOIS CASAIS & ½ — Design Tokens
 * -------------------------------
 * Identidade visual inspirada em Bento Cake:
 * fundo branco, traço preto desenhado à mão, humor pastelão,
 * cantos arredondados, muito espaço em branco.
 *
 * Este arquivo é a FONTE ÚNICA DA VERDADE de cor/tipografia.
 * Nenhum componente deve usar hex "solto" — sempre importar daqui.
 *
 * ⚠️ Relação com tailwind.config.ts: as mesmas cores também existem como
 * classes utilitárias lá (ex.: `bg-limao`) para uso em className. Aqui em
 * design-tokens.ts elas existem como valores JS porque o componente Card
 * escolhe a cor dinamicamente por categoria (`categoryColors[category].bg`)
 * — isso não dá pra fazer só com className, já que a categoria só é
 * conhecida em tempo de execução. Se mudar uma cor, mude nos DOIS lugares.
 */

// Cor de cada categoria de carta (usada no topo da carta, badges, ícones)
export const categoryColors = {
  limao: { name: "Limão", emoji: "🍋", bg: "#FFE066", ink: "#4A3B00" },
  praia: { name: "Fui à Praia", emoji: "🏖️", bg: "#5DB1FF", ink: "#00284D" },
  todoMundoBebe: { name: "Todo Mundo Bebe", emoji: "🍻", bg: "#FFA24D", ink: "#4D2600" },
  vocêBebe: { name: "Você Bebe", emoji: "🍺", bg: "#8C2F45", ink: "#FFFFFF" },
  euNunca: { name: "Eu Nunca", emoji: "🙋", bg: "#B79CFF", ink: "#2B0A66" },
  quemJa: { name: "Quem Já", emoji: "👀", bg: "#6FCF7A", ink: "#0B3D0F" },
  desafio: { name: "Desafio", emoji: "💀", bg: "#FF5C5C", ink: "#4D0000" },
  verdade: { name: "Verdade", emoji: "🤫", bg: "#FF9EC0", ink: "#5C002B" },
  escolhaAlguem: { name: "Escolha Alguém", emoji: "🎯", bg: "#4DD9CC", ink: "#003330" },
  reverte: { name: "Reverte", emoji: "🔄", bg: "#B0B0B0", ink: "#1A1A1A" },
  banheiro: { name: "Banheiro", emoji: "🚽", bg: "#B08463", ink: "#2E1B0E" },
  escudo: { name: "Escudo", emoji: "🛡️", bg: "#FFD700", ink: "#4D3D00" },
  ditador: { name: "Ditador", emoji: "👑", bg: "#9B5DE5", ink: "#2A0A4D" },
  capitao: { name: "Capitão", emoji: "🫡", bg: "#1B3A6B", ink: "#FFFFFF" },
  palavraProibida: { name: "Palavra Proibida", emoji: "🤐", bg: "#1A1A1A", ink: "#FFFFFF" },
  regra: { name: "Regra", emoji: "📜", bg: "#E8DCC4", ink: "#3D2E00" },
} as const;

export type CategoryKey = keyof typeof categoryColors;

// Paleta neutra / base do app (fora das cartas)
export const baseColors = {
  paper: "#FFFFFF",      // fundo padrão
  paperSoft: "#FFFDF7",  // fundo alternativo levemente creme
  ink: "#1A1A1A",        // traço preto "desenhado à mão"
  inkSoft: "#5C5C5C",    // texto secundário
  line: "#E5E1D8",       // divisórias sutis
  success: "#6FCF7A",
  danger: "#FF5C5C",
};

// Tipografia
export const fonts = {
  // Fonte de destaque, com "aparência de caneta" — títulos, texto das cartas
  handwritten: "var(--font-caveat)",
  // Fonte de UI, arredondada e amigável — botões, menus, labels
  rounded: "var(--font-baloo)",
};

// Raios de borda — tudo é bem arredondado, exceto o "traço à mão"
export const radii = {
  sm: "0.75rem",
  md: "1.25rem",
  lg: "2rem",
  full: "9999px",
};

// Sombra suave tipo "papel colado"
export const shadows = {
  card: "0 8px 0 0 rgba(26,26,26,0.9)", // sombra sólida deslocada (efeito sticker)
  soft: "0 4px 14px rgba(26,26,26,0.08)",
};
