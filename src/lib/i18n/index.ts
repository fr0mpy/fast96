/**
 * i18n configuration for Fast96 Health
 * Internationalization setup using react-i18next
 */

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import * as Localization from 'expo-localization'

import en from './locales/en.json'

/**
 * Supported language codes
 */
export const SUPPORTED_LANGUAGES = ['en'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

/**
 * Initialize i18n with react-i18next
 */
i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  lng: Localization.getLocales()[0]?.languageCode ?? 'en',
  fallbackLng: 'en',
  resources: {
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
