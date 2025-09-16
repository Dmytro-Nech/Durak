import React from 'react';
import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface PlayerBadgeProps {
  name: string;
  cardsCount: number;
  isAttacker?: boolean;
  isDefender?: boolean;
}

export const PlayerBadge: React.FC<PlayerBadgeProps> = ({ name, cardsCount, isAttacker, isDefender }) => {
  const { t } = useTranslation();

  return (
    <View
      className={`min-w-[120px] rounded-2xl border px-4 py-2 ${
        isAttacker ? 'border-emerald-400 bg-emerald-500/10' : isDefender ? 'border-amber-400 bg-amber-500/10' : 'border-slate-700'
      }`}
    >
      <Text className="text-base font-semibold text-white">{name}</Text>
      <Text className="text-sm text-slate-300">{cardsCount}</Text>
      {isAttacker && <Text className="text-xs uppercase text-emerald-300">{t('game.attacker')}</Text>}
      {isDefender && <Text className="text-xs uppercase text-amber-300">{t('game.defender')}</Text>}
    </View>
  );
};
