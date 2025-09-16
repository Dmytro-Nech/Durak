import React, { useCallback } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import {
  backDesignOptions,
  difficultyOptions,
  languageOptions,
  playerCountOptions,
  tableThemes,
} from '@/constants/settingsOptions';
import { useSettings } from '@/providers/SettingsProvider';
import { LanguageCode } from '@/types/settings';
import { OptionButton } from '@/components/OptionButton';

const SettingsScreen = () => {
  const { t } = useTranslation();
  const { settings, updateSettings, loading, changeLanguage } = useSettings();

  const handleLanguageChange = useCallback(
    async (language: LanguageCode) => {
      await changeLanguage(language);
    },
    [changeLanguage],
  );

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-900">
        <Text className="text-lg text-white">...</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-slate-900" contentContainerStyle={{ padding: 24 }}>
      <View className="gap-6">
        <View>
          <Text className="pb-3 text-xl font-semibold text-white">{t('settings.language')}</Text>
          <View className="flex-row flex-wrap gap-2">
            {languageOptions.map((language) => (
              <OptionButton
                key={language}
                label={language.toUpperCase()}
                selected={settings.language === language}
                onPress={() => handleLanguageChange(language)}
              />
            ))}
          </View>
        </View>

        <View>
          <Text className="pb-3 text-xl font-semibold text-white">{t('settings.back')}</Text>
          <View className="flex-row flex-wrap gap-2">
            {backDesignOptions.map((option) => (
              <OptionButton
                key={option.id}
                label={option.id}
                selected={settings.backDesign === option.id}
                onPress={() => updateSettings({ backDesign: option.id })}
              />
            ))}
          </View>
        </View>

        <View>
          <Text className="pb-3 text-xl font-semibold text-white">{t('settings.difficulty')}</Text>
          <View className="flex-row flex-wrap gap-2">
            {difficultyOptions.map((difficulty) => (
              <OptionButton
                key={difficulty}
                label={difficulty}
                selected={settings.difficulty === difficulty}
                onPress={() => updateSettings({ difficulty })}
              />
            ))}
          </View>
        </View>

        <View>
          <Text className="pb-3 text-xl font-semibold text-white">{t('settings.players')}</Text>
          <View className="flex-row flex-wrap gap-2">
            {playerCountOptions.map((count) => (
              <OptionButton
                key={count}
                label={count.toString()}
                selected={settings.playersCount === count}
                onPress={() => updateSettings({ playersCount: count })}
              />
            ))}
          </View>
        </View>

        <View>
          <Text className="pb-3 text-xl font-semibold text-white">{t('settings.table')}</Text>
          <View className="flex-row flex-wrap gap-2">
            {tableThemes.map((theme) => (
              <OptionButton
                key={theme.id}
                label={theme.id}
                selected={settings.tableTheme === theme.id}
                onPress={() => updateSettings({ tableTheme: theme.id })}
              />
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;
