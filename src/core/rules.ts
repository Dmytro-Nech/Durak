import { Card, Player, TableState } from '@/types/game';

import { RANKS } from './deck';

const rankStrength = new Map(RANKS.map((rank, index) => [rank, index]));

const getPlayerById = (players: Player[], playerId: string) => players.find((player) => player.id === playerId);

export const getDefenderLimit = (state: TableState) => {
  const defender = state.players[state.defenderIndex];
  const defendedCards = state.piles.filter((pair) => pair.defense).length;
  return (defender?.hand.length ?? 0) + defendedCards;
};

export const cardBeats = (card: Card, target: Card, trump: Card['suit']) => {
  if (card.suit === target.suit) {
    return (rankStrength.get(card.rank) ?? 0) > (rankStrength.get(target.rank) ?? 0);
  }
  if (card.suit === trump && target.suit !== trump) {
    return true;
  }
  return false;
};

export const getRanksOnTable = (state: TableState) => {
  const ranks = new Set<Card['rank']>();
  state.piles.forEach((pair) => {
    ranks.add(pair.attack.rank);
    if (pair.defense) {
      ranks.add(pair.defense.rank);
    }
  });
  return ranks;
};

export const canPlayAttack = (state: TableState, playerId: string, card: Card) => {
  const defenderLimit = getDefenderLimit(state);
  if (state.piles.length >= 6 || state.piles.length >= defenderLimit) {
    return false;
  }

  const attacker = state.players[state.attackerIndex];
  const defender = state.players[state.defenderIndex];
  if (!attacker || !defender) {
    return false;
  }

  if (state.turnPhase === 'attack' && attacker.id !== playerId) {
    return false;
  }

  if (state.turnPhase === 'throw-in' && defender.id === playerId) {
    return false;
  }

  if (state.piles.length === 0) {
    return true;
  }

  const ranks = getRanksOnTable(state);
  return ranks.has(card.rank);
};

export const canPlayDefense = (state: TableState, playerId: string, attackCardId: string, defenseCard: Card) => {
  if (state.turnPhase !== 'defense') {
    return false;
  }
  const defender = state.players[state.defenderIndex];
  if (!defender || defender.id !== playerId) {
    return false;
  }
  const attackPair = state.piles.find((pair) => pair.attack.id === attackCardId);
  if (!attackPair || attackPair.defense) {
    return false;
  }

  return cardBeats(defenseCard, attackPair.attack, state.trump);
};

export const canPlayThrowIn = (state: TableState, playerId: string, card: Card) => {
  if (state.turnPhase !== 'throw-in' && state.turnPhase !== 'attack') {
    return false;
  }
  return canPlayAttack(state, playerId, card);
};

export const getPlayableCards = (state: TableState, playerId: string): string[] => {
  const player = getPlayerById(state.players, playerId);
  if (!player) {
    return [];
  }

  if (state.turnPhase === 'defense' && state.players[state.defenderIndex]?.id !== playerId) {
    return [];
  }

  if ((state.turnPhase === 'attack' || state.turnPhase === 'throw-in') && state.players[state.defenderIndex]?.id === playerId) {
    return [];
  }

  if (state.turnPhase === 'defense') {
    const attackCards = state.piles.filter((pair) => !pair.defense);
    if (!attackCards.length) {
      return [];
    }
    const target = attackCards[0].attack;
    return player.hand.filter((card) => canPlayDefense(state, playerId, target.id, card)).map((card) => card.id);
  }

  return player.hand.filter((card) => canPlayAttack(state, playerId, card)).map((card) => card.id);
};
