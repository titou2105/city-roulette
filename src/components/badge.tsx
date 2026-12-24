import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type BadgeProps = {
  label: string;
  /** Petit pictogramme devant le texte (emoji : rendu identique sur mobile et web). */
  icon?: string;
};

// Pastille arrondie pour une info courte (catégorie, prix…), lisible d'un coup d'œil.
export function Badge({ label, icon }: BadgeProps) {
  return (
    <ThemedView type="backgroundSelected" style={styles.badge}>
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
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    gap: Spacing.one,
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  // Un libellé long passe à la ligne au lieu de dépasser.
  label: {
    flexShrink: 1,
  },
});
