import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        "paper-soft": "#FFFDF7",
        ink: "#1A1A1A",
        "ink-soft": "#5C5C5C",
        line: "#E5E1D8",
        // categorias
        limao: "#FFE066",
        praia: "#5DB1FF",
        "todo-mundo-bebe": "#FFA24D",
        "voce-bebe": "#8C2F45",
        "eu-nunca": "#B79CFF",
        "quem-ja": "#6FCF7A",
        desafio: "#FF5C5C",
        verdade: "#FF9EC0",
        "escolha-alguem": "#4DD9CC",
        reverte: "#B0B0B0",
        banheiro: "#B08463",
        escudo: "#FFD700",
        ditador: "#9B5DE5",
        capitao: "#1B3A6B",
        "palavra-proibida": "#1A1A1A",
        regra: "#E8DCC4",
      },
      fontFamily: {
        hand: ["var(--font-caveat)", "cursive"],
        rounded: ["var(--font-baloo)", "sans-serif"],
      },
      borderRadius: {
        sm: "0.75rem",
        md: "1.25rem",
        lg: "2rem",
        card: "1.75rem",
      },
      borderWidth: {
        3: "3px", // usado em Input, formulários e bordas "à mão" — Tailwind padrão não tem essa espessura
      },
      boxShadow: {
        sticker: "0 8px 0 0 rgba(26,26,26,0.9)",
        soft: "0 4px 14px rgba(26,26,26,0.08)",
      },
      keyframes: {
        wobble: {
          "0%, 100%": { transform: "rotate(-0.6deg)" },
          "50%": { transform: "rotate(0.6deg)" },
        },
      },
      animation: {
        wobble: "wobble 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
