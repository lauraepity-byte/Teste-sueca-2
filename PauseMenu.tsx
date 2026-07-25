"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Button from "./Button";

interface PauseMenuProps {
  onClose: () => void;
  onRestart: () => void;
  onNewGame: () => void;
  onAddPlayer: () => void;
}

/**
 * Modal simples acionado pelo botão de pausa dentro da partida.
 * Ações: Pausar (fechar = retomar), Reiniciar, Novo jogo, Adicionar jogador.
 * Entra com um fade + leve "pop" de escala — nada chamativo demais.
 * Acessibilidade: role="dialog", foco não é preso (modal simples), mas
 * a tecla Esc fecha, igual ao toque fora da caixa.
 */
export default function PauseMenu({ onClose, onRestart, onNewGame, onAddPlayer }: PauseMenuProps) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Menu de pausa"
      className="fixed inset-0 bg-ink/50 flex items-center justify-center z-50 p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="sketch-border bg-paper w-full max-w-xs p-6 flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-hand text-3xl text-center mb-2">Pausado</h2>
        <Button variant="secondary" onClick={onClose}>▶️ Continuar</Button>
        <Button variant="secondary" onClick={onAddPlayer}>➕ Adicionar jogador</Button>
        <Button variant="secondary" onClick={onRestart}>🔄 Reiniciar</Button>
        <Button variant="danger" onClick={onNewGame}>🏠 Novo jogo</Button>
      </motion.div>
    </motion.div>
  );
}
