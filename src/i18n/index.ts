import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import en from '../../assets/locales/en.json';
import ru from '../../assets/locales/ru.json';
import uk from '../../assets/locales/uk.json';

export const resources = {
  en: { translation: en },
  ru: { translation: ru },
  uk: { translation: uk },
} as const;

export type SupportedLanguage = keyof typeof resources;

const fallbackLanguage: SupportedLanguage = 'ru';

const resolveLanguage = (language?: string): SupportedLanguage => {
  if (language && language in resources) {
    return language as SupportedLanguage;
  }
  const [deviceLanguage] = Localization.locale.split('-');
  if (deviceLanguage in resources) {
    return deviceLanguage as SupportedLanguage;
  }
  return fallbackLanguage;
};

export const initI18n = (language?: string) => {
  const targetLanguage = resolveLanguage(language);

  if (!i18next.isInitialized) {
    i18next.use(initReactI18next).init({
      compatibilityJSON: 'v4',
      resources,
      lng: targetLanguage,
      fallbackLng: fallbackLanguage,
      interpolation: {
        escapeValue: false,
      },
    });
  } else {
    i18next.changeLanguage(targetLanguage);
  }

  return i18next;
};

export { i18next };

export default i18next;
