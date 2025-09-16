import { Card, Player, TableState } from '@/types/game';

import { drawUpToSix } from './deck';
import { canPlayAttack, canPlayDefense, getPlayableCards, getDefenderLimit } from './rules';

const cloneState = (state: TableState): TableState => ({
  ...state,
  players: state.players.map((player) => ({ ...player, hand: [...player.hand] })),
  deck: [...state.deck],
  discard: [...state.discard],
  piles: state.piles.map((pair) => ({
    attack: { ...pair.attack },
    defense: pair.defense ? { ...pair.defense } : undefined,
  })),
  winners: [...state.winners],
});

const findPlayerIndex = (players: Player[], playerId: string) => players.findIndex((player) => player.id === playerId);

const removeCardFromHand = (player: Player, cardId: string) => {
  const index = player.hand.findIndex((card) => card.id === cardId);
  if (index === -1) {
    throw new Error(`Card ${cardId} not found in hand`);
  }
  const [card] = player.hand.splice(index, 1);
  return card;
};

const nextPlayerIndex = (state: TableState, currentIndex: number) => {
  if (state.players.length === 0) {
    return 0;
  }
  let nextIndex = (currentIndex + 1) % state.players.length;
  let safety = 0;
  while (state.winners.includes(state.players[nextIndex].id) && safety <= state.players.length) {
    nextIndex = (nextIndex + 1) % state.players.length;
    safety += 1;
  }
  return nextIndex;
};

const refillHands = (state: TableState, startIndex: number) => {
  const { players, deck } = drawUpToSix(state.players, state.deck, startIndex);
  state.players = players;
  state.deck = deck;
};

const updateWinners = (state: TableState) => {
  const winnersSet = new Set(state.winners);
  state.players.forEach((player) => {
    if (player.hand.length === 0 && state.deck.length === 0) {
      winnersSet.add(player.id);
    }
  });
  state.winners = state.players
    .filter((player) => winnersSet.has(player.id))
    .map((player) => player.id);
};

const canThrowMore = (state: TableState) => {
  if (state.piles.length === 0) {
    return false;
  }
  if (state.piles.length >= 6 || state.piles.length >= getDefenderLimit(state)) {
    return false;
  }

  const defenderId = state.players[state.defenderIndex]?.id;
  const originalPhase = state.turnPhase;
  state.turnPhase = 'throw-in';
  const result = state.players.some((player) => {
    if (!player || player.id === defenderId) {
      return false;
    }
    if (state.winners.includes(player.id)) {
      return false;
    }
    return getPlayableCards(state, player.id).length > 0;
  });
  state.turnPhase = originalPhase;
  return result;
};

export const applyAttack = (state: TableState, playerId: string, cardId: string): TableState => {
  const next = cloneState(state);
  const playerIndex = findPlayerIndex(next.players, playerId);
  if (playerIndex === -1) {
    return state;
  }

  const player = next.players[playerIndex];
  const card = player.hand.find((item) => item.id === cardId);
  if (!card || !canPlayAttack(next, playerId, card)) {
    return state;
  }

  const playedCard = removeCardFromHand(player, cardId);
  next.piles.push({ attack: playedCard });
  next.turnPhase = 'defense';
  next.attackerIndex = playerIndex;
  return next;
};

export const applyDefense = (state: TableState, playerId: string, attackCardId: string, defenseCardId: string): TableState => {
  const next = cloneState(state);
  const defender = next.players[next.defenderIndex];
  if (!defender || defender.id !== playerId) {
    return state;
  }

  const defenseCard = defender.hand.find((card) => card.id === defenseCardId);
  if (!defenseCard || !canPlayDefense(next, playerId, attackCardId, defenseCard)) {
    return state;
  }

  const targetPair = next.piles.find((pair) => pair.attack.id === attackCardId);
  if (!targetPair) {
    return state;
  }

  targetPair.defense = removeCardFromHand(defender, defenseCardId);

  const hasOpenAttacks = next.piles.some((pair) => !pair.defense);
  if (hasOpenAttacks) {
    next.turnPhase = 'defense';
  } else {
    next.turnPhase = canThrowMore(next) ? 'throw-in' : 'cleanup';
  }

  return next;
};

export const applyThrowIn = (state: TableState, playerId: string, cardId: string): TableState => {
  const next = cloneState(state);
  const playerIndex = findPlayerIndex(next.players, playerId);
  if (playerIndex === -1) {
    return state;
  }

  const player = next.players[playerIndex];
  const card = player.hand.find((item) => item.id === cardId);
  if (!card) {
    return state;
  }

  if (!canPlayAttack(next, playerId, card)) {
    return state;
  }

  const playedCard = removeCardFromHand(player, cardId);
  next.piles.push({ attack: playedCard });
  next.turnPhase = 'defense';
  return next;
};

export const pickup = (state: TableState): TableState => {
  const next = cloneState(state);
  const defender = next.players[next.defenderIndex];
  if (!defender) {
    return state;
  }

  next.piles.forEach((pair) => {
    defender.hand.push(pair.attack);
    if (pair.defense) {
      defender.hand.push(pair.defense);
    }
  });

  next.piles = [];
  const drawStartIndex = state.attackerIndex;
  refillHands(next, drawStartIndex);

  next.turnPhase = 'attack';
  next.defenderIndex = nextPlayerIndex(next, next.defenderIndex);
  next.attackerIndex = state.attackerIndex;
  updateWinners(next);
  return next;
};

export const finishTrick = (state: TableState): TableState => {
  const next = cloneState(state);
  const drawStartIndex = state.attackerIndex;

  next.discard.push(
    ...next.piles.flatMap((pair) => (pair.defense ? [pair.attack, pair.defense] : [pair.attack])),
  );
  next.piles = [];

  const newAttackerIndex = next.defenderIndex;
  const newDefenderIndex = nextPlayerIndex(next, newAttackerIndex);

  refillHands(next, drawStartIndex);

  next.attackerIndex = newAttackerIndex;
  next.defenderIndex = newDefenderIndex;
  next.turnPhase = 'attack';
  updateWinners(next);
  return next;
};

export const checkGameEnd = (state: TableState) => {
  const activePlayers = state.players.filter((player) => !state.winners.includes(player.id));
  if (activePlayers.length <= 1 && state.deck.length === 0) {
    return {
      isFinished: true,
      winners: state.winners,
      durak: activePlayers[0]?.id,
    } as const;
  }
  return {
    isFinished: false,
    winners: state.winners,
  } as const;
};
