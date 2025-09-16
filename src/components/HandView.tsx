import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Card } from '@/types/game';

import { CardView } from './CardView';

interface HandViewProps {
  cards: Card[];
  playableIds?: string[];
  disabled?: boolean;
  onCardPress?: (card: Card) => void;
  cardBack?: string;
}

export const HandView: React.FC<HandViewProps> = ({
  cards,
  playableIds = [],
  disabled = false,
  onCardPress,
  cardBack,
}) => {
  const playableSet = new Set(playableIds);

  return (
    <ScrollView
      horizontal
      contentContainerStyle={{ gap: 12, paddingHorizontal: 12, paddingVertical: 16 }}
      className="max-h-36"
      showsHorizontalScrollIndicator={false}
    >
      {cards.map((card) => {
        const isPlayable = playableSet.size === 0 || playableSet.has(card.id);
        return (
          <Pressable
            key={card.id}
            disabled={disabled || !isPlayable || !onCardPress}
            onPress={() => onCardPress?.(card)}
            className="active:translate-y-1"
          >
            <CardView
              rank={card.rank}
              suit={card.suit}
              highlighted={isPlayable}
              disabled={!isPlayable}
              backDesign={cardBack}
            />
          </Pressable>
        );
      })}
      {!cards.length && <View className="h-24 w-16 items-center justify-center rounded-xl border-2 border-dashed border-slate-500" />}
    </ScrollView>
  );
};
