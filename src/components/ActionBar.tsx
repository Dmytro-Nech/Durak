import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface ActionBarProps {
  onBeat?: () => void;
  onTake?: () => void;
  onPass?: () => void;
  disabledActions?: {
    beat?: boolean;
    take?: boolean;
    pass?: boolean;
  };
}

export const ActionBar: React.FC<ActionBarProps> = ({
  onBeat,
  onTake,
  onPass,
  disabledActions = {},
}) => {
  const { t } = useTranslation();

  const actions = [
    { key: 'beat', label: t('game.beat'), handler: onBeat, disabled: disabledActions.beat },
    { key: 'take', label: t('game.take'), handler: onTake, disabled: disabledActions.take },
    { key: 'pass', label: t('game.pass'), handler: onPass, disabled: disabledActions.pass },
  ] as const;

  return (
    <View className="flex-row justify-around gap-3 rounded-2xl bg-slate-800 p-3">
      {actions.map((action) => (
        <Pressable
          key={action.key}
          onPress={action.handler}
          disabled={!action.handler || action.disabled}
          className={`flex-1 rounded-xl py-3 ${
            action.disabled ? 'bg-slate-700 opacity-50' : 'bg-amber-500'
          }`}
        >
          <Text className={`text-center text-lg font-semibold ${action.disabled ? 'text-slate-400' : 'text-slate-900'}`}>
            {action.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};
