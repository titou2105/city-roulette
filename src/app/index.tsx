import type { ExternalPathString } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge } from '@/components/badge';
import { ExternalLink } from '@/components/external-link';
import { MomentFilter } from '@/components/moment-filter';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import {
  activityProvider,
  dataLicenseUrl,
  filterByMoment,
  pickRandomActivity,
  type Activity,
} from '@/data';
import type { ActivityCategory, ActivityMoment, PriceLevel } from '@/data/types';
import { useIosAnnouncement } from '@/hooks/use-ios-announcement';
import { useTheme } from '@/hooks/use-theme';
import { useTranslation, type TranslationKey } from '@/i18n';

// Écran « Surprends-moi » (US-1.1) : un bouton tire une sortie au hasard.
// « Relancer » (US-1.2) : pas de répétition avant d'avoir tout vu.
// Fiche complète (US-2.1), avec le lien vers l'article source (US-2.2).
// Chargement échoué ou liste vide : un message et « Réessayer » (US-1.4).
// Choix du moment avant le tirage : ce soir, ce week-end ou peu importe (US-1.3).
export default function HomeScreen() {
  const t = useTranslation();
  const theme = useTheme();
  // null = pas (encore) de données : chargement en cours, ou échoué si hasLoadError.
  const [activities, setActivities] = useState<Activity[] | null>(null);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [current, setCurrent] = useState<Activity | undefined>();
  // Activités déjà vues pendant la session (en mémoire : vidée si on recharge l'app).
  const [seenIds, setSeenIds] = useState<string[]>([]);

  // undefined = « peu importe » : choix par défaut, pour tirer sans rien régler.
  const [moment, setMoment] = useState<ActivityMoment | undefined>();
  // Heure de la dernière action : l'app peut rester ouverte longtemps, et une sortie se terminer
  // entre-temps (US-5.4). Chaque action la remet à jour.
  const [now, setNow] = useState(() => new Date());

  function loadActivities() {
    activityProvider.getActivities().then(setActivities, (error: unknown) => {
      // Le détail technique va dans la console ; l'utilisateur voit un message simple.
      console.warn('Failed to load activities', error);
      setHasLoadError(true);
    });
  }

  // Chargement au premier affichage de l'écran.
  useEffect(() => {
    loadActivities();
  }, []);

  function handleRetry() {
    // On revient à l'état de chargement avant de relancer la demande.
    setHasLoadError(false);
    setActivities(null);
    setNow(new Date());
    loadActivities();
  }

  const isLoading = activities === null && !hasLoadError;
  // On filtre ici plutôt que de recharger : changer de moment est instantané.
  const candidates = activities ? filterByMoment(activities, moment, now) : [];
  // Message à afficher quand aucun tirage n'est possible (sinon null).
  const problemKey = hasLoadError
    ? 'home.loadError'
    : activities && candidates.length === 0
      ? // « Choisis un autre moment » n'aide que si un moment est choisi et qu'il y a des sorties.
        moment && activities.length > 0
        ? 'home.emptyForMoment'
        : 'home.empty'
      : null;

  useIosAnnouncement(problemKey ? t(problemKey) : current?.title);

  function handleMomentChange(newMoment: ActivityMoment | undefined) {
    const changeTime = new Date();
    setMoment(newMoment);
    setNow(changeTime);
    // Une fiche déjà affichée mais infaisable au nouveau moment contredirait le choix : on l'enlève.
    if (current && filterByMoment([current], newMoment, changeTime).length === 0) setCurrent(undefined);
  }

  function handleSurprise() {
    // On filtre à l'heure du clic : `candidates` date de l'action précédente.
    const drawTime = new Date();
    const available = filterByMoment(activities ?? [], moment, drawTime);
    setNow(drawTime);
    // On passe les activités déjà vues pour ne pas les reproposer avant la fin du tour.
    const draw = pickRandomActivity(available, seenIds);
    setCurrent(draw.activity);
    // Rien à tirer (tout vient de se terminer) : on garde la mémoire des sorties déjà vues.
    if (draw.activity) setSeenIds(draw.seenIds);
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Centré quand tout tient à l'écran, défilable sinon (petit téléphone, grands caractères). */}
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          <ThemedText type="subtitle" headingLevel={1} style={styles.centered}>
            {t('home.title')}
          </ThemedText>

          <MomentFilter value={moment} onChange={handleMomentChange} />

          {/* « aria-live » : le lecteur d'écran lit la sortie tirée ou le message d'erreur dès qu'il
              apparaît. La zone doit rester à l'écran : seul son contenu change.
              « collapsable » : sans lui, Android supprime cette vue de simple mise en page, et l'annonce avec. */}
          <View aria-live="polite" collapsable={false} style={styles.result}>
            {isLoading ? (
              <View style={styles.loading}>
                {/* Décoratif : le texte dit déjà que ça charge. */}
                <View aria-hidden>
                  <ActivityIndicator color={theme.textSecondary} />
                </View>
                <ThemedText themeColor="textSecondary">{t('home.loading')}</ThemedText>
              </View>
            ) : problemKey ? (
              <ThemedText style={styles.centered}>{t(problemKey)}</ThemedText>
            ) : current ? (
              <ActivityCard activity={current} />
            ) : (
              <ThemedText themeColor="textSecondary" style={styles.centered}>
                {t('home.prompt')}
              </ThemedText>
            )}
          </View>

          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={problemKey ? handleRetry : handleSurprise}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.text, opacity: isLoading ? 0.4 : pressed ? 0.8 : 1 },
            ]}>
            {/* Un seul bouton : « Réessayer » en cas de problème (US-1.4),
                « Relancer » une fois une fiche affichée (US-1.2). */}
            <ThemedText style={{ color: theme.background }}>
              {t(problemKey ? 'home.retry' : current ? 'home.reroll' : 'home.surpriseMe')}
            </ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

// Pictogramme de chaque catégorie : on reconnaît le type de sortie sans lire.
const CATEGORY_ICONS: Record<ActivityCategory, string> = {
  culture: '🖼️',
  food: '🍽️',
  nightlife: '🍸',
  outdoor: '🌳',
  show: '🎭',
  unusual: '✨',
  leisure: '🎯',
};

// Prix à traduire ; les niveaux en € s'affichent tels quels.
const PRICE_KEYS: Partial<Record<PriceLevel, TranslationKey>> = {
  free: 'price.free',
  conditional: 'price.conditional',
  paid: 'price.paid',
};

// Fiche de l'activité tirée (US-2.1) : de quoi décider en quelques secondes.
function ActivityCard({ activity }: { activity: Activity }) {
  const t = useTranslation();
  const theme = useTheme();
  const priceKey = PRICE_KEYS[activity.price];
  const priceLabel = priceKey ? t(priceKey) : activity.price;

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="smallBold" themeColor="textSecondary">
        {activity.neighborhood}
      </ThemedText>
      <ThemedText headingLevel={2} style={styles.cardTitle}>
        {activity.title}
      </ThemedText>
      <ThemedView type="backgroundElement" style={styles.badges}>
        <Badge icon={CATEGORY_ICONS[activity.category]} label={t(`category.${activity.category}`)} />
        <Badge label={priceLabel} />
      </ThemedView>
      <ThemedText>{activity.summary}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {t('home.source', { name: activity.sourceName })}
      </ThemedText>
      {/* Lien vers l'article (US-2.2) : navigateur intégré sur mobile, nouvel onglet sur le web.
          On renvoie le lecteur vers le blog pour tous les détails (horaires, adresse, réservation).
          Expo Router type ses liens : une URL « https://… » est valide, on le lui précise. */}
      <ExternalLink
        href={activity.sourceUrl as ExternalPathString}
        accessibilityRole="link"
        style={styles.sourceLink}>
        <ThemedText type="smallBold" style={{ color: theme.text }}>
          {t('home.readArticle')}
        </ThemedText>
      </ExternalLink>
      {dataLicenseUrl ? (
        <ExternalLink
          href={dataLicenseUrl as ExternalPathString}
          accessibilityRole="link"
          style={styles.sourceLink}>
          <ThemedText type="small" themeColor="textSecondary">
            {t('home.dataLicense')}
          </ThemedText>
        </ExternalLink>
      ) : null}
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
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.four,
  },
  centered: {
    textAlign: 'center',
  },
  result: {
    alignSelf: 'stretch',
  },
  loading: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  card: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  sourceLink: {
    alignSelf: 'flex-start',
    // Zone de clic de 44 px (20 de texte + 2 × 12). La marge négative absorbe une partie de cet
    // espace, sans que deux liens qui se suivent se chevauchent.
    paddingVertical: Spacing.one + Spacing.two,
    marginVertical: -Spacing.one,
  },
  cardTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: 600,
  },
  button: {
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.six,
  },
});
