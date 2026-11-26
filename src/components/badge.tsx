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
      <ThemedText type="small">
        {/* L'emoji est décoratif : le lecteur d'écran ne lit que le libellé. */}
        {icon ? (
          <ThemedText type="small" accessibilityElementsHidden importantForAccessibility="no">
            {`${icon} `}
          </ThemedText>
        ) : null}
        {label}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
});
