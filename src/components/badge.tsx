import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import { radius, space } from '@/theme/layout';

type BadgeProps = {
  label: string;
  /** Petit pictogramme devant le texte (emoji : rendu identique sur mobile et web). */
  icon?: string;
};

// Pastille arrondie pour une info courte (catégorie, prix…), lisible d'un coup d'œil.
export function Badge({ label, icon }: BadgeProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: theme.colors.surface2, borderColor: theme.colors.border },
      ]}>
      {/* L'emoji est décoratif : le lecteur d'écran ne lit que le libellé.
          Il a son propre texte, car un texte imbriqué ne peut pas être masqué sur mobile. */}
      {icon ? (
        <ThemedText type="small" aria-hidden>
          {icon}
        </ThemedText>
      ) : null}
      <ThemedText type="small" style={styles.label}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    gap: space[1],
    paddingVertical: space[1],
    paddingHorizontal: space[3],
    borderWidth: 1,
    borderRadius: radius.full,
  },
  // Un libellé long passe à la ligne au lieu de dépasser.
  label: {
    flexShrink: 1,
  },
});
