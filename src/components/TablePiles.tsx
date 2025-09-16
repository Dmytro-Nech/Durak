import React from 'react';
import { Text, View } from 'react-native';

import { CardPair } from '@/types/game';

import { CardView } from './CardView';

interface TablePilesProps {
  piles: CardPair[];
}

export const TablePiles: React.FC<TablePilesProps> = ({ piles }) => (
  <View className="flex-1 items-center justify-center gap-4 py-4">
    {piles.length === 0 && (
      <View className="items-center justify-center rounded-3xl border-2 border-dashed border-slate-600 px-6 py-8">
        <Text className="text-slate-400">—</Text>
      </View>
    )}
    {piles.map((pair) => (
      <View key={pair.attack.id} className="flex-row items-center gap-4">
        <CardView rank={pair.attack.rank} suit={pair.attack.suit} highlighted />
        {pair.defense ? (
          <CardView rank={pair.defense.rank} suit={pair.defense.suit} />
        ) : (
          <View className="h-24 w-16 rounded-xl border-2 border-dashed border-slate-600" />
        )}
      </View>
    ))}
  </View>
);
