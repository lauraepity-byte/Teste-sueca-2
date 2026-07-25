/**
 * Dispara uma explosão de confete. Import dinâmico porque canvas-confetti
 * usa `document`/`window` e não pode rodar durante a renderização no
 * servidor (SSR) do Next.js.
 */
export async function dispararConfete() {
  if (typeof window === "undefined") return;
  const confetti = (await import("canvas-confetti")).default;

  confetti({
    particleCount: 80,
    spread: 70,
    startVelocity: 35,
    origin: { y: 0.6 },
    colors: ["#FFE066", "#5DB1FF", "#FF9EC0", "#6FCF7A", "#B79CFF"],
  });
}
