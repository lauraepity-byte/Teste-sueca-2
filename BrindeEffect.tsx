"use client";

import { motion, AnimatePresence } from "framer-motion";

interface BrindeEffectProps {
  show: boolean;
}

/**
 * Pequeno efeito de "brinde" — taças que sobem, balançam e desaparecem.
 * Disparado nas cartas Todo Mundo Bebe / Você Bebe. É rápido e discreto
 * (regra do "nunca exagerar" da identidade visual).
 */
export default function BrindeEffect({ show }: BrindeEffectProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.6 }}
          animate={{ opacity: 1, y: -10, scale: 1.3, rotate: [0, -8, 8, 0] }}
          exit={{ opacity: 0, y: -40, scale: 0.8 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-7xl z-30"
        >
          🥂
        </motion.div>
      )}
    </AnimatePresence>
  );
}
