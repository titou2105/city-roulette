import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { ActivityMoment } from '@/data';
import { useTheme } from '@/hooks/use-theme';
import { useTranslation, type TranslationKey } from '@/i18n';

// Hauteur minimale confortable au doigt (recommandation Apple et Google).
const MIN_TOUCH_HEIGHT = 44;

// « undefined » = peu importe : aucun filtre.
const OPTIONS: { value: ActivityMoment | undefined; labelKey: TranslationKey }[] = [
  { value: 'tonight', labelKey: 'moment.tonight' },
  { value: 'weekend', labelKey: 'moment.weekend' },
  { value: undefined, labelKey: 'moment.any' },
];

type MomentFilterProps = {
  value: ActivityMoment | undefined;
  onChange: (moment: ActivityMoment | undefined) => void;
};

// Choix du moment (US-1.3) : un seul actif à la fois, comme des boutons radio.
export function MomentFilter({ value, onChange }: MomentFilterProps) {
  const t = useTranslation();
  const theme = useTheme();

  return (
    <View role="radiogroup" aria-label={t('moment.label')} style={styles.group}>
      {OPTIONS.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.labelKey}
            role="radio"
            aria-checked={isSelected}
            onPress={() => onChange(option.value)}
            style={[
              styles.option,
              { backgroundColor: isSelected ? theme.text : theme.backgroundElement },
            ]}>
            <ThemedText
              type="smallBold"
              style={{ color: isSelected ? theme.background : theme.text }}>
              {t(option.labelKey)}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  option: {
    minHeight: MIN_TOUCH_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.four,
  },
});
