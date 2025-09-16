import React from 'react';
import { Text, View } from 'react-native';

import { Suit } from '@/types/game';

const suitSymbols: Record<Suit, string> = {
  heart: '♥',
  diamond: '♦',
  club: '♣',
  spade: '♠',
};

interface CardViewProps {
  rank: string;
  suit: Suit;
  faceDown?: boolean;
  highlighted?: boolean;
  disabled?: boolean;
  backDesign?: string;
}

export const CardView: React.FC<CardViewProps> = ({
  rank,
  suit,
  faceDown = false,
  highlighted = false,
  disabled = false,
  backDesign = 'classic',
}) => {
  if (faceDown) {
    return (
      <View
        className={`h-24 w-16 items-center justify-center rounded-xl border-2 border-slate-700 ${
          backDesign === 'midnight' ? 'bg-slate-800' : backDesign === 'sunset' ? 'bg-amber-600' : 'bg-red-700'
        } ${disabled ? 'opacity-40' : ''}`}
      />
    );
  }

  const isRed = suit === 'heart' || suit === 'diamond';

  return (
    <View
      className={`h-24 w-16 rounded-xl border-2 bg-white ${
        highlighted ? 'border-amber-400 shadow-lg shadow-amber-400/40' : 'border-slate-600'
      } ${disabled ? 'opacity-40' : ''}`}
    >
      <View className="flex-1 justify-between p-2">
        <Text className={`text-lg font-bold ${isRed ? 'text-red-500' : 'text-slate-900'}`}>{rank}</Text>
        <Text className={`text-xl ${isRed ? 'text-red-500' : 'text-slate-900'}`}>{suitSymbols[suit]}</Text>
      </View>
    </View>
  );
};
