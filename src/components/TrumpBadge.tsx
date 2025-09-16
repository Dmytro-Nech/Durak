import React from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Suit } from '@/types/game';

const suitSymbols: Record<Suit, string> = {
  heart: '♥',
  diamond: '♦',
  club: '♣',
  spade: '♠',
};

interface TrumpBadgeProps {
  suit: Suit;
}

export const TrumpBadge: React.FC<TrumpBadgeProps> = ({ suit }) => {
  const { t } = useTranslation();

  return (
    <View className="rounded-2xl bg-slate-800 px-4 py-2">
      <Text className="text-base font-semibold text-amber-400">
        {t('game.trump')}: {suitSymbols[suit]}
      </Text>
    </View>
  );
};
