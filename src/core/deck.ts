import { Card, Player } from '@/types/game';

export const SUITS = ['spade', 'club', 'diamond', 'heart'] as const;
export const RANKS = ['6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'] as const;

export const createDeck = (): Card[] => {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({
        id: `${suit}-${rank}`,
        rank,
        suit,
      });
    }
  }
  return shuffle(deck);
};

export const shuffle = <T>(items: T[]): T[] => {
  const deck = [...items];
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
};

export const deal = (players: Player[], deck: Card[], cardsPerPlayer = 6) => {
  const nextPlayers = players.map((player) => ({ ...player, hand: [...player.hand] }));
  const nextDeck = [...deck];

  for (let i = 0; i < cardsPerPlayer; i += 1) {
    for (const player of nextPlayers) {
      const card = nextDeck.shift();
      if (card) {
        player.hand.push(card);
      }
    }
  }

  return { players: nextPlayers, deck: nextDeck };
};

export const drawUpToSix = (players: Player[], deck: Card[], startIndex: number) => {
  const nextPlayers = players.map((player) => ({ ...player, hand: [...player.hand] }));
  const nextDeck = [...deck];
  const totalPlayers = players.length;

  for (let offset = 0; offset < totalPlayers; offset += 1) {
    const index = (startIndex + offset) % totalPlayers;
    const player = nextPlayers[index];
    while (player.hand.length < 6) {
      const card = nextDeck.shift();
      if (!card) {
        break;
      }
      player.hand.push(card);
    }
  }

  return { players: nextPlayers, deck: nextDeck };
};
