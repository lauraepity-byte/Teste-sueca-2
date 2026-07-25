"use client";

import { motion, AnimatePresence, PanInfo } from "framer-motion";
import Card from "./Card";
import { CardInstance } from "@/lib/game/deck";

interface SwipeCardProps {
  card: CardInstance;
  onSwipeNext: () => void;
}

// Distância mínima de arrasto (px) pra considerar que o gesto foi um swipe.
const SWIPE_THRESHOLD = 90;

/**
 * Carta com duas animações combinadas:
 * 1) "Virar carta": ao trocar (key = card.id), a carta nova entra girando
 *    no eixo Y (efeito flip) e a antiga sai deslizando pra esquerda.
 * 2) "Deslizar para a esquerda": a carta pode ser arrastada com o dedo;
 *    passando o limiar, dispara onSwipeNext (equivalente ao botão).
 * O botão "Próxima carta" continua existindo como alternativa acessível
 * (nem todo mundo gosta de/consegue fazer gestos).
 */
export default function SwipeCard({ card, onSwipeNext }: SwipeCardProps) {
  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -SWIPE_THRESHOLD) {
      onSwipeNext();
    }
  }

  return (
    <div className="w-full h-full" style={{ perspective: 1200 }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={card.id}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.5}
          onDragEnd={handleDragEnd}
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ x: -260, rotate: -12, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          style={{ transformStyle: "preserve-3d", width: "100%", height: "100%", cursor: "grab" }}
          whileTap={{ cursor: "grabbing" }}
          tabIndex={0}
          role="group"
          aria-label={`Carta ${card.number}: ${card.text}. Pressione seta para a esquerda para a próxima carta.`}
          onKeyDown={(e) => e.key === "ArrowLeft" && onSwipeNext()}
        >
          <Card category={card.category} text={card.text} number={card.number} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
