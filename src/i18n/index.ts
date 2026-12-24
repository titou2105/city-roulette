import { getLocales } from 'expo-localization';
import { I18n, type TranslateOptions } from 'i18n-js';
import { useCallback, useSyncExternalStore } from 'react';

import { en, type Translations } from './en';
import { fr } from './fr';

export const SUPPORTED_LANGUAGES = ['en', 'fr'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';

const i18n = new I18n({ en, fr });
i18n.defaultLocale = DEFAULT_LANGUAGE;
i18n.locale = DEFAULT_LANGUAGE;
// Si une clé manque dans une langue, on affiche l'anglais plutôt qu'un message d'erreur.
i18n.enableFallback = true;
// Règle du pluriel français : 0 et 1 au singulier (l'anglais met 0 au pluriel).
i18n.pluralization.register('fr', (_i18n, count) => (count < 2 ? ['one'] : ['other']));

/**
 * Langue de l'appareil (téléphone ou navigateur), si on la gère ; sinon l'anglais.
 * getLocales() renvoie les langues préférées de l'utilisateur, dans l'ordre.
 */
export function detectLanguage(): Language {
  for (const locale of getLocales()) {
    const code = locale.languageCode as Language | null;
    if (code && SUPPORTED_LANGUAGES.includes(code)) return code;
  }
  return DEFAULT_LANGUAGE;
}

// Toutes les clés possibles, sous forme « home.loading ». Un objet avec « one/other »
// est une clé de pluriel : on s'arrête à son nom (ex. « home.count » pour { one, other }).
type KeyPaths<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string
    ? `${Prefix}${K}`
    : T[K] extends { one: string; other: string }
      ? `${Prefix}${K}`
      : KeyPaths<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type TranslationKey = KeyPaths<Translations>;

// Rien à écouter : on veut juste savoir si on tourne côté navigateur ou côté serveur.
const subscribe = () => () => {};

/**
 * Langue affichée.
 *
 * Sur le web, la page est d'abord générée côté serveur, qui ne connaît pas la langue
 * du visiteur. On affiche donc l'anglais au premier rendu, puis la vraie langue une
 * fois dans le navigateur (même principe que useColorScheme), pour éviter un décalage.
 */
export function useLanguage(): Language {
  return useSyncExternalStore(
    subscribe,
    detectLanguage, // dans le navigateur ou sur le téléphone
    () => DEFAULT_LANGUAGE, // pendant le rendu serveur
  );
}

/**
 * Hook à utiliser dans les écrans : const t = useTranslation(); t('home.loading').
 */
export function useTranslation() {
  const language = useLanguage();

  return useCallback(
    (key: TranslationKey, options?: TranslateOptions) => i18n.t(key, { ...options, locale: language }),
    [language],
  );
}
