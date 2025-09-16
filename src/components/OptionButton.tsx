import React from 'react';
import { Pressable, Text } from 'react-native';

interface OptionButtonProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export const OptionButton: React.FC<OptionButtonProps> = ({ label, selected = false, onPress }) => (
  <Pressable
    onPress={onPress}
    className={`rounded-xl px-4 py-2 ${selected ? 'bg-amber-500' : 'bg-slate-700'} active:opacity-80`}
  >
    <Text className={`text-base font-semibold ${selected ? 'text-slate-900' : 'text-white'}`}>{label}</Text>
  </Pressable>
);
