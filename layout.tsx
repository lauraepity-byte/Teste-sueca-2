import type { Metadata, Viewport } from "next";
import { Caveat, Baloo_2 } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/lib/game/GameContext";
import { SettingsProvider } from "@/lib/game/SettingsContext";

// Fonte "caneta" — títulos e texto das cartas
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
});

// Fonte arredondada — interface, botões, menus
const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo",
});

export const metadata: Metadata = {
  title: "Dois Casais & ½ — jogo de festa",
  description: "O jogo de festa mais divertido para jogar com os amigos.",
  // Ajuste applicationName/icons/manifest quando os assets finais existirem
  // (ver checklist de deploy no README).
  applicationName: "Dois Casais & ½",
};

// Prioridade celular (spec): trava zoom acidental e respeita a notch/safe-area.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FFE066",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${caveat.variable} ${baloo.variable} font-rounded bg-paper text-ink antialiased`}>
        <SettingsProvider>
          <GameProvider>{children}</GameProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
