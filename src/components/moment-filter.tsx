import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { ActivityMoment } from '@/data';
import { useTheme } from '@/hooks/use-theme';
import { useTranslation, type TranslationKey } from '@/i18n';
import { focusRing, glowShadow } from '@/theme/effects';
import { radius, space, touchTarget } from '@/theme/layout';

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
      style={[
        styles.group,
        { backgroundColor: theme.glass.surface, borderColor: theme.glass.border },
      ]}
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
              focusRing(theme),
              isSelected && {
                backgroundColor: theme.colors.accent,
                boxShadow: glowShadow(theme),
              },
            ]}>
            <ThemedText type="smallBold" themeColor={isSelected ? 'accentForeground' : 'text'}>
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
    gap: space[1],
    padding: space[1],
    borderWidth: 1,
    borderRadius: radius.md,
  },
  option: {
    minHeight: touchTarget,
    justifyContent: 'center',
    paddingHorizontal: space[3],
    borderRadius: radius.sm,
  },
});
