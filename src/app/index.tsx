import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { activityProvider } from '@/data';
import { useTranslation } from '@/i18n';

// Écran temporaire : il prouve que les données mockées sont bien chargées.
// Le vrai écran « Surprends-moi » arrive à l'étape suivante.
export default function HomeScreen() {
  const t = useTranslation();
  const [count, setCount] = useState<number | null>(null);

  // Chargement au premier affichage de l'écran.
  useEffect(() => {
    activityProvider.getActivities().then((activities) => setCount(activities.length));
  }, []);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.centered}>
          {t('home.title')}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.centered}>
          {count === null ? t('home.loading') : t('home.activitiesLoaded', { count })}
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.three,
  },
  centered: {
    textAlign: 'center',
  },
});
