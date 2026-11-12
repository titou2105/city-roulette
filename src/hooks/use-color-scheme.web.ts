import { useSyncExternalStore } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

// Rien à écouter : on veut juste savoir si on tourne côté navigateur ou côté serveur.
const subscribe = () => () => {};

/**
 * Sur le web, la page est d'abord générée côté serveur, qui ne connaît pas le thème
 * de l'utilisateur. On renvoie donc « light » au premier rendu, puis le vrai thème
 * une fois dans le navigateur (sans setState dans un useEffect).
 */
export function useColorScheme() {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true, // dans le navigateur
    () => false, // pendant le rendu serveur
  );
  const colorScheme = useRNColorScheme();

  return isClient ? colorScheme : 'light';
}
