# 🍋 Dois Casais & ½

Jogo de festa para celular. Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion.

## Roadmap (como o projeto foi construído)

- [x] **Etapa 1 — Estrutura + identidade visual**: tokens de cor/tipografia, Tailwind, componentes base (Button, Card, Badge)
- [x] **Etapa 2 — Telas**: Início, Cadastro de Jogadores, Carta, Menu/Pausa, Regras, Créditos, Configurações
- [x] **Etapa 3 — Lógica do jogo**: baralho, embaralhar, estado (Capitão, Escudo, Banheiro, Palavra Proibida, Regra, Reverte, Modo Caos)
- [x] **Etapa 4 — Animações**: virar carta, swipe, confete, brinde, micro-interações
- [x] **Etapa 5 — Revisão final**: acessibilidade, correções de tipagem/HTML, guardas defensivas, checklist de deploy

## Estrutura do projeto

```
dois-casais-e-meio/
├── app/
│   ├── layout.tsx          # fontes, metadata, viewport, providers globais
│   ├── page.tsx             # Tela Inicial
│   ├── globals.css          # reset, textura de papel, .sketch-border
│   ├── error.tsx             # error boundary da aplicação
│   ├── not-found.tsx         # 404 com a identidade visual
│   ├── jogadores/page.tsx    # Cadastro de Jogadores
│   ├── jogo/page.tsx          # Tela da Carta (baralho real + animações)
│   ├── regras/page.tsx        # Regras (estático)
│   ├── creditos/page.tsx      # Créditos (estático)
│   └── configuracoes/page.tsx # Sons + Modo Caos
├── components/
│   ├── layout/
│   │   └── Header.tsx        # cabeçalho com botão voltar
│   └── ui/
│       ├── Button.tsx        # botão "sticker" com micro-interações
│       ├── Card.tsx          # carta do jogo (topo/centro/rodapé)
│       ├── SwipeCard.tsx      # Card + flip 3D + gesto de arrastar
│       ├── BrindeEffect.tsx   # animação de taças 🥂
│       ├── Badge.tsx          # selo de status
│       ├── Input.tsx          # campo de texto
│       ├── PlayerChip.tsx     # jogador cadastrado (com excluir)
│       ├── TopStatusBar.tsx   # Capitão/Palavra Proibida/Regra/Banheiro
│       └── PauseMenu.tsx      # modal de pausa (dialog acessível)
├── lib/
│   ├── design-tokens.ts      # fonte única de cor/tipografia (valores JS)
│   └── game/
│       ├── cardPools.ts       # textos de cada categoria
│       ├── deck.ts             # buildDeck() + shuffle() (Fisher-Yates)
│       ├── chaosEvents.ts      # eventos do 🎲 Modo Caos
│       ├── confetti.ts         # wrapper do canvas-confetti (import dinâmico)
│       ├── GameContext.tsx     # estado da partida (reducer)
│       └── SettingsContext.tsx # som + Modo Caos (persistidos em localStorage)
├── tailwind.config.ts         # cores/fontes/bordas como classes utilitárias
├── tsconfig.json
├── next.config.js
├── postcss.config.js
├── .eslintrc.json
└── .gitignore
```

## Identidade visual (resumo)

- Fundo branco com leve textura de papel
- Traço preto grosso (`.sketch-border`) com sombra sólida deslocada — efeito "sticker desenhado à mão"
- Tipografia dupla: **Caveat** (caneta, títulos/cartas) + **Baloo 2** (UI, arredondada)
- Cada categoria de carta tem cor própria — ver `lib/design-tokens.ts`
- ⚠️ As cores existem em dois lugares por necessidade técnica: `tailwind.config.ts`
  (classes utilitárias) e `lib/design-tokens.ts` (valores JS para o `Card`
  escolher cor por categoria em tempo de execução). Mudou uma cor da paleta?
  Mude nos dois arquivos.

## Estado da partida (`lib/game/GameContext.tsx`)

O jogo sabe, a qualquer momento: jogadores e de quem é a vez, direção do
turno (Reverte), Capitão, quem tem Escudo, quem tem o Banheiro, Palavra
Proibida e Regra ativas. `GameProvider` e `SettingsProvider` envolvem todo
o app em `app/layout.tsx`, então o estado sobrevive à navegação entre telas.

## Animações

- **Virar carta + swipe**: `SwipeCard.tsx` (flip 3D com `framer-motion`,
  arrastar para a esquerda avança; setinha ⬅️ do teclado também funciona)
- **Confete**: `lib/game/confetti.ts`, disparado nas cartas Capitão e Escudo
- **Brinde**: `BrindeEffect.tsx`, disparado em Todo Mundo Bebe / Você Bebe
- Micro-interações de toque/hover no `Button`; modal de pausa com entrada suave

## Acessibilidade

- Todos os botões de ícone têm `aria-label`
- Modal de pausa: `role="dialog"`, `aria-modal`, fecha com Esc
- Toggles de Configurações: `role="switch"` + `aria-checked`
- Campo de nome do jogador: `aria-label`; erros com `role="alert"`
- Carta: navegável por teclado (seta ⬅️ avança), com `aria-label` descritivo
- `prefers-reduced-motion` respeitado em `globals.css`
- Botões nunca aninhados dentro de `<Link>` (evita `<button>` dentro de `<a>`, HTML inválido)

## Como rodar localmente

```bash
npm install
npm run dev
```

## Checklist antes do deploy

- [ ] Rodar `npm install && npm run build` localmente (não foi possível
      rodar aqui por falta de acesso à rede no ambiente de geração) e
      corrigir qualquer erro de tipo que o compilador apontar
- [ ] Gerar ícones reais (favicon, apple-touch-icon) e colocar em `public/`
      + referenciar em `metadata.icons` no `layout.tsx`
- [ ] Se quiser os sons opcionais da spec original (virar carta, brinde,
      corneta, banheiro), adicionar os arquivos de áudio em `public/sounds/`
      e um pequeno hook `useSound()` que respeita `somLigado` do `SettingsContext`
- [ ] Testar em dispositivo real (iOS Safari + Android Chrome) — gestos de
      arrastar e áreas de toque foram pensados pra celular, mas vale conferir
- [ ] Ajustar a quantidade de cartas por categoria em `lib/game/deck.ts`
      (`DECK_COMPOSITION`) se quiser partidas mais longas/curtas
- [ ] Deploy recomendado: [Vercel](https://vercel.com) (zero-config para Next.js)

## Limitações conhecidas

- Sons são opcionais na spec original e não foram implementados nesta
  versão — só a estrutura de toggle em Configurações já existe
- O `next-env.d.ts` é gerado automaticamente pelo `npm install`/`next dev`;
  não está incluso no zip (está no `.gitignore`)
