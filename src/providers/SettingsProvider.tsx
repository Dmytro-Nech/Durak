import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { initI18n } from '@/i18n';
import { defaultSettings, loadSettings, saveSettings } from '@/storage/settings';
import { LanguageCode, Settings } from '@/types/settings';

type SettingsContextValue = {
  settings: Settings;
  loading: boolean;
  updateSettings: (patch: Partial<Settings>) => Promise<void>;
  changeLanguage: (language: LanguageCode) => Promise<void>;
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const loaded = await loadSettings();
      setSettings(loaded);
      initI18n(loaded.language);
      setLoading(false);
    };

    bootstrap();
  }, []);

  const persistSettings = useCallback(async (next: Settings) => {
    setSettings(next);
    await saveSettings(next);
  }, []);

  const updateSettings = useCallback(
    async (patch: Partial<Settings>) => {
      const merged = { ...settings, ...patch } as Settings;
      await persistSettings(merged);
      if (patch.language) {
        initI18n(patch.language);
      }
    },
    [persistSettings, settings],
  );

  const changeLanguage = useCallback(
    async (language: LanguageCode) => {
      await updateSettings({ language });
    },
    [updateSettings],
  );

  const value = useMemo<SettingsContextValue>(
    () => ({ settings, loading, updateSettings, changeLanguage }),
    [changeLanguage, loading, settings, updateSettings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
};
