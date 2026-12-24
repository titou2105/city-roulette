import Head from 'expo-router/head';

import { useLanguage, useTranslation } from '@/i18n';

// Titre de l'onglet et langue de la page : sans elle, un lecteur d'écran lirait
// les textes français avec une prononciation anglaise.
export function PageHead() {
  const language = useLanguage();
  const t = useTranslation();
  return (
    <Head>
      <html lang={language} />
      <title>{t('home.title')}</title>
    </Head>
  );
}
