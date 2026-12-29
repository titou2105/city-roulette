// Une graisse par import : passer par la racine du paquet embarquerait ses 14 polices dans l'app.
import { PlusJakartaSans_400Regular } from '@expo-google-fonts/plus-jakarta-sans/400Regular';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans/800ExtraBold';

// Chaque graisse est une police à part : on la choisit par son nom, pas avec fontWeight
// (Android et le web ajouteraient un faux gras).
export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  heading: 'PlusJakartaSans_700Bold',
  display: 'PlusJakartaSans_800ExtraBold',
} as const;

export const fontFiles = {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
};
