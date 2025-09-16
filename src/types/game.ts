export type Suit = 'spade' | 'club' | 'diamond' | 'heart';
export type Rank = '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  id: string;
  suit: Suit;
  rank: Rank;
}

export type PlayerType = 'human' | 'bot';

export interface Player {
  id: string;
  type: PlayerType;
  hand: Card[];
}

export type TurnPhase = 'attack' | 'defense' | 'throw-in' | 'cleanup';

export interface CardPair {
  attack: Card;
  defense?: Card;
}

export interface TableState {
  players: Player[];
  attackerIndex: number;
  defenderIndex: number;
  deck: Card[];
  trump: Suit;
  discard: Card[];
  piles: CardPair[];
  turnPhase: TurnPhase;
  winners: string[];
}
