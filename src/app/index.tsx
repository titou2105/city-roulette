import type { ExternalPathString } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge } from '@/components/badge';
import { ExternalLink } from '@/components/external-link';
import { MomentFilter } from '@/components/moment-filter';
import { ThemedText } from '@/components/themed-text';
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
import { focusRing, glowShadow, haloBackground } from '@/theme/effects';
import { gap, maxContentWidth, radius, space, touchTarget } from '@/theme/layout';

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
    <View style={[styles.container, haloBackground(theme)]}>
      <SafeAreaView style={styles.safeArea}>
        {/* Centré quand tout tient à l'écran, défilable sinon (petit téléphone, grands caractères). */}
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
          <View style={styles.header}>
            {/* Décoratif : le titre dit déjà le nom de l'app. */}
            <View aria-hidden>
              <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
            </View>
            <ThemedText type="title" headingLevel={1} style={styles.centered}>
              {t('home.title')}
            </ThemedText>
          </View>

          <MomentFilter value={moment} onChange={handleMomentChange} />

          {/* « aria-live » : le lecteur d'écran lit la sortie tirée ou le message d'erreur dès qu'il
              apparaît. La zone doit rester à l'écran : seul son contenu change.
              « collapsable » : sans lui, Android supprime cette vue de simple mise en page, et l'annonce avec. */}
          <View aria-live="polite" collapsable={false} style={styles.result}>
            {isLoading ? (
              <View style={styles.loading}>
                {/* Décoratif : le texte dit déjà que ça charge. */}
                <View aria-hidden>
                  <ActivityIndicator color={theme.colors.muted} />
                </View>
                <ThemedText themeColor="muted">{t('home.loading')}</ThemedText>
              </View>
            ) : problemKey ? (
              <ThemedText style={styles.centered}>{t(problemKey)}</ThemedText>
            ) : current ? (
              <ActivityCard activity={current} />
            ) : (
              <ThemedText themeColor="muted" style={styles.centered}>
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
              focusRing(theme),
              {
                backgroundColor: theme.colors.accent,
                boxShadow: glowShadow(theme),
                opacity: isLoading ? 0.4 : pressed ? 0.8 : 1,
              },
            ]}>
            {/* Un seul bouton : « Réessayer » en cas de problème (US-1.4),
                « Relancer » une fois une fiche affichée (US-1.2). */}
            <ThemedText type="bold" themeColor="accentForeground">
              {t(problemKey ? 'home.retry' : current ? 'home.reroll' : 'home.surpriseMe')}
            </ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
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
    <View
      style={[
        styles.card,
        { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
      ]}>
      <ThemedText type="smallBold" themeColor="muted">
        {activity.neighborhood}
      </ThemedText>
      <ThemedText type="heading" headingLevel={2}>
        {activity.title}
      </ThemedText>
      <View style={styles.badges}>
        <Badge icon={CATEGORY_ICONS[activity.category]} label={t(`category.${activity.category}`)} />
        <Badge label={priceLabel} />
      </View>
      <ThemedText>{activity.summary}</ThemedText>
      <ThemedText type="small" themeColor="muted">
        {t('home.source', { name: activity.sourceName })}
      </ThemedText>
      {/* Lien vers l'article (US-2.2) : navigateur intégré sur mobile, nouvel onglet sur le web.
          On renvoie le lecteur vers le blog pour tous les détails (horaires, adresse, réservation).
          Expo Router type ses liens : une URL « https://… » est valide, on le lui précise. */}
      <ExternalLink
        href={activity.sourceUrl as ExternalPathString}
        accessibilityRole="link"
        style={StyleSheet.flatten([styles.sourceLink, focusRing(theme)])}>
        <ThemedText type="smallBold" themeColor="accent" style={styles.link}>
          {t('home.readArticle')}
        </ThemedText>
      </ExternalLink>
      {dataLicenseUrl ? (
        <ExternalLink
          href={dataLicenseUrl as ExternalPathString}
          accessibilityRole="link"
          style={StyleSheet.flatten([styles.sourceLink, focusRing(theme)])}>
          <ThemedText type="small" themeColor="muted">
            {t('home.dataLicense')}
          </ThemedText>
        </ExternalLink>
      ) : null}
    </View>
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
    maxWidth: maxContentWidth,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: gap.screen,
    paddingVertical: gap.section,
    justifyContent: 'center',
    alignItems: 'center',
    gap: space[5],
  },
  header: {
    alignItems: 'center',
    gap: space[3],
  },
  logo: {
    width: space[8],
    height: space[8],
    borderRadius: radius.md,
  },
  centered: {
    textAlign: 'center',
  },
  result: {
    alignSelf: 'stretch',
  },
  loading: {
    alignItems: 'center',
    gap: gap.list,
  },
  card: {
    padding: gap.card,
    borderWidth: 1,
    borderRadius: radius.md,
    gap: gap.list,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: gap.list,
  },
  sourceLink: {
    alignSelf: 'flex-start',
    // Zone de clic d'au moins 44 px (texte + 2 × 12). La marge négative absorbe une partie de cet
    // espace, sans que deux liens qui se suivent se chevauchent.
    paddingVertical: space[3],
    marginVertical: -space[1],
  },
  link: {
    textDecorationLine: 'underline',
  },
  button: {
    minHeight: touchTarget,
    justifyContent: 'center',
    paddingVertical: space[3],
    paddingHorizontal: space[6],
    borderRadius: radius.sm,
  },
});
