import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/constants/storageKeys';
import { Stats } from '@/types/settings';

export const defaultStats: Stats = {
  gamesPlayed: 0,
  wins: 0,
  losses: 0,
};

export const loadStats = async (): Promise<Stats> => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.stats);
    if (stored) {
      return { ...defaultStats, ...JSON.parse(stored) } as Stats;
    }
  } catch (error) {
    console.warn('Failed to load stats', error);
  }
  return defaultStats;
};

export const saveStats = async (stats: Stats) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
  } catch (error) {
    console.warn('Failed to save stats', error);
  }
};

export const resetStats = async (): Promise<Stats> => {
  await saveStats(defaultStats);
  return defaultStats;
};
