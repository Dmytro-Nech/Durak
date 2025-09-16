import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/constants/storageKeys';
import { Settings } from '@/types/settings';

export const defaultSettings: Settings = {
  language: 'ru',
  backDesign: 'classic',
  difficulty: 'medium',
  playersCount: 2,
  tableTheme: 'felt',
};

export const loadSettings = async (): Promise<Settings> => {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.settings);
    if (stored) {
      return { ...defaultSettings, ...JSON.parse(stored) } as Settings;
    }
  } catch (error) {
    console.warn('Failed to load settings', error);
  }
  return defaultSettings;
};

export const saveSettings = async (settings: Settings) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch (error) {
    console.warn('Failed to save settings', error);
  }
};
