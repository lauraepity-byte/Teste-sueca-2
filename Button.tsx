"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

type Variant = "primary" | "secondary" | "ghost" | "danger";

// HTMLMotionProps é o tipo correto pra props de um <motion.button> — evita
// o conflito de tipos entre eventos do React e os do framer-motion
// (ex.: onDrag tem assinaturas diferentes nos dois mundos).
interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
}

// Mapa de cor por variante — sempre puxando das classes definidas no tailwind.config
const variantClasses: Record<Variant, string> = {
  primary: "bg-limao text-ink",
  secondary: "bg-paper text-ink",
  ghost: "bg-transparent text-ink shadow-none border-dashed",
  danger: "bg-desafio text-white",
};

/**
 * Botão "sticker": borda preta grossa, sombra sólida deslocada.
 * Pequena animação de toque (encolhe) e hover (sobe levemente) —
 * é o "micro efeito" que dá vida à interface sem exagerar.
 */
export default function Button({
  children,
  variant = "primary",
  icon,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95, y: 2, boxShadow: "none" }}
      transition={{ duration: 0.12 }}
      className={`sketch-border font-rounded font-bold text-lg px-6 py-3
        flex items-center justify-center gap-2
        disabled:opacity-40 disabled:pointer-events-none
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink
        ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </motion.button>
  );
}
