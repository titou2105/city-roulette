import { Platform, Pressable, StyleSheet, View } from 'react-native';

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

// Touches qui font avancer (+1) ou reculer (-1) dans un groupe de boutons radio ; espace choisit sur place.
const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
  ' ': 0,
};

type MomentFilterProps = {
  value: ActivityMoment | undefined;
  onChange: (moment: ActivityMoment | undefined) => void;
};

// Choix du moment (US-1.3) : un seul actif à la fois, comme des boutons radio.
export function MomentFilter({ value, onChange }: MomentFilterProps) {
  const t = useTranslation();
  const theme = useTheme();

  // Clavier sur le web : une seule puce s'atteint avec Tab, les flèches passent d'une puce à l'autre.
  function handleKeyDown(event: KeyboardEvent) {
    const step = KEY_STEPS[event.key];
    if (step === undefined || event.ctrlKey || event.altKey || event.metaKey) return;
    const radios = [...(event.currentTarget as HTMLElement).children] as HTMLElement[];
    const focused = radios.indexOf(event.target as HTMLElement);
    if (focused === -1) return;
    event.preventDefault(); // sinon la page défile
    const next = (focused + step + OPTIONS.length) % OPTIONS.length;
    radios[next].focus();
    onChange(OPTIONS[next].value);
  }
  const isWeb = Platform.OS === 'web';
  // « object » : l'événement clavier est celui du navigateur, que les types de React Native ignorent.
  const groupKeyboardProps: object | null = isWeb ? { onKeyDown: handleKeyDown } : null;

  return (
    <View
      role="radiogroup"
      aria-label={t('moment.label')}
      style={styles.group}
      {...groupKeyboardProps}>
      {OPTIONS.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.labelKey}
            role="radio"
            aria-checked={isSelected}
            tabIndex={isWeb && !isSelected ? -1 : 0}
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
