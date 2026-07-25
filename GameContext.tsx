"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { buildDeck, CardInstance } from "./deck";

/**
 * ESTADO GLOBAL DA PARTIDA
 * O jogo precisa saber, a qualquer momento:
 * - quem está jogando e de quem é a vez
 * - quem possui Escudo
 * - quem é o Capitão
 * - quem possui o Banheiro
 * - qual é a Palavra Proibida
 * - qual é a Regra atual
 * - quem é o próximo jogador (derivado de currentPlayerIndex + direction)
 */
interface DitadorInfo {
  jogador: string;
  regra: string;
}

interface GameState {
  players: string[];
  currentPlayerIndex: number;
  direction: 1 | -1; // controlado pela carta Reverte
  deck: CardInstance[];
  deckPosition: number;
  currentCard: CardInstance | null;

  capitao: string | null;
  escudoHolders: string[];
  banheiroHolder: string | null;
  palavraProibida: string | null;
  regraAtiva: string | null;
  ditador: DitadorInfo | null;

  // Quando uma carta exige texto do jogador (Ditador / Palavra Proibida),
  // a tela mostra um formulário até isso ser preenchido.
  pendingInput: "ditador" | "palavraProibida" | null;

  chaosMessage: string | null;
  started: boolean;
}

type Action =
  | { type: "START_GAME"; players: string[] }
  | { type: "ADD_PLAYER"; name: string }
  | { type: "NEXT_CARD" }
  | { type: "SET_DITADOR_RULE"; regra: string }
  | { type: "SET_PALAVRA_PROIBIDA"; palavra: string }
  | { type: "USE_ESCUDO"; jogador: string }
  | { type: "SHOW_CHAOS"; mensagem: string }
  | { type: "DISMISS_CHAOS" }
  | { type: "RESTART" }
  | { type: "NEW_GAME" };

const initialState: GameState = {
  players: [],
  currentPlayerIndex: 0,
  direction: 1,
  deck: [],
  deckPosition: 0,
  currentCard: null,
  capitao: null,
  escudoHolders: [],
  banheiroHolder: null,
  palavraProibida: null,
  regraAtiva: null,
  ditador: null,
  pendingInput: null,
  chaosMessage: null,
  started: false,
};

// Aplica os efeitos instantâneos de uma carta ao estado (Capitão, Banheiro,
// Escudo, Regra, Reverte). Ditador e Palavra Proibida entram em modo de
// espera (pendingInput) porque dependem de texto digitado pelo jogador.
function applyCardEffects(state: GameState, card: CardInstance, jogadorAtual: string): Partial<GameState> {
  switch (card.category) {
    case "capitao":
      return { capitao: jogadorAtual };
    case "banheiro":
      return { banheiroHolder: jogadorAtual };
    case "escudo":
      return { escudoHolders: [...new Set([...state.escudoHolders, jogadorAtual])] };
    case "regra":
      return { regraAtiva: card.text };
    case "reverte":
      return { direction: state.direction === 1 ? -1 : 1 };
    case "ditador":
      return { pendingInput: "ditador" };
    case "palavraProibida":
      return { pendingInput: "palavraProibida" };
    default:
      return {};
  }
}

function proximoIndiceJogador(state: GameState): number {
  const total = state.players.length;
  return (state.currentPlayerIndex + state.direction + total) % total;
}

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "START_GAME": {
      // Guarda defensiva: a UI já impede começar com menos de 2 jogadores,
      // mas o reducer não deveria confiar cegamente em quem o chama.
      if (action.players.length < 2) return state;

      const deck = buildDeck();
      const jogadorAtual = action.players[0];
      const primeiraCarta = deck[0];
      return {
        ...initialState,
        players: action.players,
        deck,
        deckPosition: 0,
        currentCard: primeiraCarta,
        started: true,
        ...applyCardEffects(initialState, primeiraCarta, jogadorAtual),
      };
    }

    case "ADD_PLAYER": {
      if (state.players.includes(action.name)) return state;
      return { ...state, players: [...state.players, action.name] };
    }

    case "NEXT_CARD": {
      if (state.pendingInput) return state; // trava até preencher Ditador/Palavra
      if (state.players.length === 0) return state; // guarda defensiva

      let deck = state.deck;
      let nextPos = state.deckPosition + 1;

      // Baralho acabou: embaralha um novo automaticamente (jogo contínuo).
      if (nextPos >= deck.length) {
        deck = buildDeck();
        nextPos = 0;
      }

      const nextIndex = proximoIndiceJogador(state);
      const jogadorAtual = state.players[nextIndex];
      const carta = deck[nextPos];

      return {
        ...state,
        deck,
        deckPosition: nextPos,
        currentCard: carta,
        currentPlayerIndex: nextIndex,
        chaosMessage: null,
        ...applyCardEffects(state, carta, jogadorAtual),
      };
    }

    case "SET_DITADOR_RULE": {
      const jogadorAtual = state.players[state.currentPlayerIndex];
      return {
        ...state,
        ditador: { jogador: jogadorAtual, regra: action.regra },
        pendingInput: null,
      };
    }

    case "SET_PALAVRA_PROIBIDA": {
      return { ...state, palavraProibida: action.palavra, pendingInput: null };
    }

    case "USE_ESCUDO": {
      return {
        ...state,
        escudoHolders: state.escudoHolders.filter((j) => j !== action.jogador),
      };
    }

    case "SHOW_CHAOS":
      return { ...state, chaosMessage: action.mensagem };

    case "DISMISS_CHAOS":
      return { ...state, chaosMessage: null };

    case "RESTART": {
      const deck = buildDeck();
      const jogadorAtual = state.players[0];
      return {
        ...initialState,
        players: state.players,
        deck,
        currentCard: deck[0],
        started: true,
        ...applyCardEffects(initialState, deck[0], jogadorAtual),
      };
    }

    case "NEW_GAME":
      return initialState;

    default:
      return state;
  }
}

interface GameContextValue extends GameState {
  jogadorAtual: string | null;
  proximoJogador: string | null;
  dispatch: React.Dispatch<Action>;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const jogadorAtual = state.players[state.currentPlayerIndex] ?? null;
  const proximoJogador = state.players.length
    ? state.players[proximoIndiceJogador(state)]
    : null;

  return (
    <GameContext.Provider value={{ ...state, jogadorAtual, proximoJogador, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

// Hook de acesso ao estado/ações da partida. Lança erro se usado fora do
// GameProvider — ajuda a pegar erro de integração cedo, em desenvolvimento.
export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame precisa ser usado dentro de <GameProvider>");
  return ctx;
}
