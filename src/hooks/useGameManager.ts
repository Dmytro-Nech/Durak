import { useCallback, useEffect, useMemo, useState } from 'react';

import { createDeck, deal } from '@/core/deck';
import { applyAttack, applyDefense, applyThrowIn, checkGameEnd, finishTrick, pickup } from '@/core/engine';
import { getPlayableCards } from '@/core/rules';
import { Player, TableState } from '@/types/game';
import { useSettings } from '@/providers/SettingsProvider';

const HUMAN_PLAYER_ID = 'human';

const createPlayers = (count: number): Player[] => {
  const players: Player[] = [
    { id: HUMAN_PLAYER_ID, type: 'human', hand: [] },
  ];

  for (let index = 1; index < count; index += 1) {
    players.push({ id: `bot-${index}`, type: 'bot', hand: [] });
  }

  return players;
};

const rankOrder = {
  '6': 0,
  '7': 1,
  '8': 2,
  '9': 3,
  '10': 4,
  J: 5,
  Q: 6,
  K: 7,
  A: 8,
} as const;

const findInitialAttacker = (players: Player[], trump: TableState['trump']) => {
  let attackerIndex = 0;
  let lowestRank = Infinity;

  players.forEach((player, index) => {
    player.hand.forEach((card) => {
      if (card.suit === trump) {
        const strength = rankOrder[card.rank];
        if (strength < lowestRank) {
          lowestRank = strength;
          attackerIndex = index;
        }
      }
    });
  });

  const defenderIndex = (attackerIndex + 1) % players.length;
  return { attackerIndex, defenderIndex };
};

const initializeGame = (playersCount: number): TableState => {
  const players = createPlayers(playersCount);
  const deck = createDeck();
  const { players: dealtPlayers, deck: remainingDeck } = deal(players, deck);
  const trumpCard = remainingDeck[remainingDeck.length - 1];
  const trumpSuit = trumpCard?.suit ?? 'heart';
  const { attackerIndex, defenderIndex } = findInitialAttacker(dealtPlayers, trumpSuit);

  return {
    players: dealtPlayers,
    attackerIndex,
    defenderIndex,
    deck: remainingDeck,
    trump: trumpSuit,
    discard: [],
    piles: [],
    turnPhase: 'attack',
    winners: [],
  };
};

export const useGameManager = () => {
  const { settings } = useSettings();
  const [state, setState] = useState<TableState>(() => initializeGame(settings.playersCount));

  useEffect(() => {
    setState(initializeGame(settings.playersCount));
  }, [settings.playersCount]);

  const playableCardIds = useMemo(() => getPlayableCards(state, HUMAN_PLAYER_ID), [state]);

  const handleCardPlay = useCallback(
    (cardId: string) => {
      setState((prev) => {
        if (!prev.players.length) {
          return prev;
        }

        const defender = prev.players[prev.defenderIndex];
        const isHumanDefender = defender?.id === HUMAN_PLAYER_ID;

        if (prev.turnPhase === 'defense' && isHumanDefender) {
          const openPair = prev.piles.find((pair) => !pair.defense);
          if (!openPair) {
            return prev;
          }
          return applyDefense(prev, HUMAN_PLAYER_ID, openPair.attack.id, cardId);
        }

        if ((prev.turnPhase === 'attack' || prev.turnPhase === 'throw-in') && !isHumanDefender) {
          if (prev.turnPhase === 'attack') {
            return applyAttack(prev, HUMAN_PLAYER_ID, cardId);
          }
          return applyThrowIn(prev, HUMAN_PLAYER_ID, cardId);
        }

        return prev;
      });
    },
    [],
  );

  const handleBeat = useCallback(() => {
    setState((prev) => (prev.turnPhase === 'cleanup' ? finishTrick(prev) : prev));
  }, []);

  const handleTake = useCallback(() => {
    setState((prev) => {
      if (prev.turnPhase !== 'defense' && prev.turnPhase !== 'throw-in') {
        return prev;
      }
      const defender = prev.players[prev.defenderIndex];
      if (defender?.id !== HUMAN_PLAYER_ID) {
        return prev;
      }
      return pickup(prev);
    });
  }, []);

  const handlePass = useCallback(() => {
    setState((prev) => {
      if (prev.turnPhase !== 'throw-in') {
        return prev;
      }
      return finishTrick(prev);
    });
  }, []);

  const endState = useMemo(() => checkGameEnd(state), [state]);

  return {
    state,
    playableCardIds,
    handleCardPlay,
    handleBeat,
    handleTake,
    handlePass,
    endState,
  };
};
