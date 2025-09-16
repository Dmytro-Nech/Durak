import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useStats } from '@/providers/StatsProvider';

const formatPercent = (wins: number, total: number) => {
  if (!total) {
    return '0%';
  }
  return `${Math.round((wins / total) * 100)}%`;
};

const StatsScreen = () => {
  const { stats, loading, clear } = useStats();
  const { t } = useTranslation();

  const confirmReset = () => {
    Alert.alert(t('stats.reset'), t('stats.confirmReset') ?? '', [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('stats.reset'),
        style: 'destructive',
        onPress: () => {
          void clear();
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-900">
        <Text className="text-lg text-white">...</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-slate-900" contentContainerStyle={{ padding: 24 }}>
      <View className="gap-4">
        <View className="rounded-2xl bg-slate-800 p-4">
          <Text className="text-base text-slate-300">{t('stats.played')}</Text>
          <Text className="text-2xl font-semibold text-white">{stats.gamesPlayed}</Text>
        </View>
        <View className="rounded-2xl bg-slate-800 p-4">
          <Text className="text-base text-slate-300">{t('stats.wins')}</Text>
          <Text className="text-2xl font-semibold text-emerald-400">{stats.wins}</Text>
        </View>
        <View className="rounded-2xl bg-slate-800 p-4">
          <Text className="text-base text-slate-300">{t('stats.losses')}</Text>
          <Text className="text-2xl font-semibold text-rose-400">{stats.losses}</Text>
        </View>
        <View className="rounded-2xl bg-slate-800 p-4">
          <Text className="text-base text-slate-300">{t('stats.winrate')}</Text>
          <Text className="text-2xl font-semibold text-amber-400">
            {formatPercent(stats.wins, stats.gamesPlayed)}
          </Text>
        </View>
      </View>

      <Pressable
        className="mt-6 rounded-2xl border border-amber-500 py-3"
        onPress={confirmReset}
      >
        <Text className="text-center text-lg font-semibold text-amber-400">{t('stats.reset')}</Text>
      </Pressable>
    </ScrollView>
  );
};

export default StatsScreen;
