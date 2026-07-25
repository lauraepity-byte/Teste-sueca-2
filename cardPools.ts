import { CategoryKey } from "@/lib/design-tokens";

/**
 * Conteúdo textual de cada categoria. Categorias com uma única frase fixa
 * têm pool de 1 item; categorias variadas (Eu Nunca, Verdade, Desafio...)
 * têm várias opções — uma é sorteada por carta, sem repetir enquanto
 * houver opção nova disponível.
 */
export const cardPools: Record<CategoryKey, string[]> = {
  limao: [], // tratado à parte (numeração sequencial, ver deck.ts)

  praia: [
    "um biquíni que não serve mais",
    "protetor solar vencido de 2019",
    "uma bola de vôlei murcha",
    "aquele boné que voou no primeiro vento",
    "uma canga roubada da sogra",
    "óculos escuros de plástico",
    "uma cadeira que quebrou no primeiro dia",
    "um isopor cheio de gelo (e nada mais)",
  ],

  todoMundoBebe: ["Todo mundo bebe!", "Todo mundo bebe duas vezes!"],

  vocêBebe: ["Você bebe!", "Você bebe duas vezes!"],

  euNunca: [
    "dormi na casa de um crush por engano",
    "menti pra sair mais cedo do trabalho",
    "chorei assistindo comercial",
    "dei perdido em alguém de propósito",
    "fingi que não vi a mensagem",
    "caí feio na frente de alguém que gosto",
    "dancei sozinho(a) na frente do espelho",
    "usei roupa dos outros sem avisar",
  ],

  quemJa: [
    "colou em prova",
    "ficou com o crush de um(a) amigo(a)",
    "dormiu no meio de uma festa",
    "mentiu a idade pra alguém",
    "chorou por causa de comida",
    "fingiu estar doente pra faltar",
    "stalkeou o ex nas redes sociais",
  ],

  desafio: [
    "Imite o jogador à sua direita por 1 minuto.",
    "Fale com sotaque até sua próxima vez.",
    "Deixe o grupo escolher sua próxima foto de perfil.",
    "Faça 10 polichinelos agora.",
    "Cante o refrão de uma música aleatória.",
    "Conte uma piada — se ninguém rir, você bebe.",
  ],

  verdade: [
    "Qual foi a mentira mais boba que você já contou?",
    "Quem aqui você acha mais engraçado(a)?",
    "Já teve um crush impossível? Quem?",
    "Qual seu maior medo bobo?",
    "Já fingiu gostar de um presente?",
    "Qual foi seu apelido mais vergonhoso?",
  ],

  escolhaAlguem: [
    "Escolha alguém para beber.",
    "Escolha alguém para beber duas vezes.",
  ],

  reverte: ["Inverte a ordem da rodada."],

  banheiro: ["Você é o guardião do banheiro. 🚽"],

  escudo: ["Você ganhou um escudo! Use quando precisar."],

  ditador: ["Crie uma regra para todos seguirem."],

  capitao: ["Você é o novo Capitão!"],

  palavraProibida: ["Escolha uma palavra proibida."],

  regra: [
    "Não pode apontar.",
    "Não pode cruzar as pernas.",
    "Só pode beber usando a mão esquerda.",
    "Tem que brindar antes de beber.",
    "Não pode falar o nome de ninguém.",
    "Não pode rir mostrando os dentes.",
  ],
};
