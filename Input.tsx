import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

/**
 * Campo de texto com a mesma linguagem visual dos botões/cartas:
 * borda preta grossa, cantos arredondados, sem sombra deslocada
 * (pra não competir com o botão de ação ao lado).
 */
export default function Input(props: InputProps) {
  return (
    <input
      className="border-3 border-ink rounded-md px-4 py-3 font-rounded text-lg
        bg-paper placeholder:text-ink-soft/60 focus:outline-none
        focus:ring-4 focus:ring-limao/60 w-full"
      {...props}
    />
  );
}
