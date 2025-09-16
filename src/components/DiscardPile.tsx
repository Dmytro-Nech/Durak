import React from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface DiscardPileProps {
  count: number;
}

export const DiscardPile: React.FC<DiscardPileProps> = ({ count }) => {
  const { t } = useTranslation();

  return (
    <View className="items-center">
      <Text className="text-sm text-slate-300">{t('game.discard')}</Text>
      <Text className="text-2xl font-bold text-white">{count}</Text>
    </View>
  );
};
