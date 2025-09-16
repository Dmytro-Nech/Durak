import { Link } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

const MenuButton: React.FC<{ href: string; label: string }> = ({ href, label }) => (
  <Link href={href} asChild>
    <Pressable className="w-full rounded-2xl bg-slate-700 py-4 px-6 shadow-lg active:opacity-80">
      <Text className="text-center text-xl font-semibold text-white">{label}</Text>
    </Pressable>
  </Link>
);

const HomeScreen = () => {
  const { t } = useTranslation();

  return (
    <View className="flex-1 items-center justify-center bg-slate-900 px-6">
      <View className="w-full max-w-md gap-4">
        <Text className="pb-4 text-center text-3xl font-bold text-white">Durak</Text>
        <MenuButton href="/game" label={t('menu.start')} />
        <MenuButton href="/settings" label={t('menu.settings')} />
        <MenuButton href="/stats" label={t('menu.stats')} />
      </View>
    </View>
  );
};

export default HomeScreen;
