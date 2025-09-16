import React from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface DeckCounterProps {
  remaining: number;
}

export const DeckCounter: React.FC<DeckCounterProps> = ({ remaining }) => {
  const { t } = useTranslation();

  return (
    <View className="items-center">
      <Text className="text-sm text-slate-300">{t('game.deck')}</Text>
      <Text className="text-2xl font-bold text-white">{remaining}</Text>
    </View>
  );
};
