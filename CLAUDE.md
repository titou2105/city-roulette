# City Roulette

@AGENTS.md

## En une phrase
Pour les Parisiens de 25-35 ans qui ne savent pas quoi faire ce soir ou ce week-end :
un bouton « Surprends-moi » tire une sortie au hasard, issue de blogs reconnus (ex. Paris Secret),
avec une fiche courte et un lien vers l'article source.

## Stack
- Expo SDK 58 + Expo Router + TypeScript (modèle `default` de `create-expo-app`)
- Données : mock d'abord (`src/mocks/`), flux RSS des blogs ensuite
- Supabase plus tard, seulement si besoin (favoris, comptes)

## Commandes
- Tout vérifier : `npm run check` (types + lint + tests ; lancé aussi par la CI GitHub à chaque push)
- Lancer en local : `npx expo start` (puis scanner le QR code avec Expo Go)
- Lancer dans le navigateur : `npm run web`
- Vérifier les types : `npm run typecheck`
- Linter : `npm run lint`
- Ajouter un paquet : `npx expo install <paquet>` (jamais `npm install` direct)
- Régénérer le cockpit (après chaque modif de `backlog.json` ou `product.md`) :
  `node ~/projets/harnais/global/skills/cockpit/build.mjs` (`--check` pour vérifier sans générer)
- Voir le cockpit : double-clic sur `docs/cockpit/index.html` (ou `start docs\cockpit\index.html`)

## Structure
- `src/app/` — écrans et routes (Expo Router : chaque fichier = un écran)
- `src/components/` — composants réutilisables
- `src/constants/`, `src/hooks/` — thème, hooks
- `src/i18n/` — traductions (`en.ts` = référence, `fr.ts`) et hook `useTranslation`
- `src/mocks/` — données fictives réalistes (`activities.ts` : 20 activités à Paris)
- `src/data/` — type `Activity`, interface `ActivityProvider` + implémentations mock/real ;
  les écrans importent uniquement `activityProvider` depuis `@/data`
- `docs/product.md` — vision produit (texte uniquement)
- `docs/cockpit/backlog.json` — jalons, EPIC, US, décisions, risques (format v1 du harnais, source de vérité)
- `docs/cockpit/index.html` — cockpit **généré** par `build.mjs`, ne jamais le modifier à la main

## Variables d'environnement
Voir `.env.example`. `EXPO_PUBLIC_DATA_PROVIDER=mock|real`.
Les variables `EXPO_PUBLIC_*` sont visibles dans l'app : jamais de secret dedans.
Ne jamais commiter `.env`.

## Conventions du projet
- Contenus des blogs : ne jamais copier les articles. Titre + résumé court (2 phrases max,
  reformulé) + lien vers la source + nom du blog. Passer par les flux RSS officiels et
  respecter les conditions d'utilisation de chaque site.
- Toute source externe passe par une interface unique (`ActivityProvider`) avec une
  implémentation mock et une réelle, choisie par variable d'environnement.
- Code et README en anglais, commentaires et commits en français.
- Interface bilingue EN/FR (DoD) : aucun texte affiché en dur. Chaque texte est une clé dans
  `src/i18n/en.ts` puis `src/i18n/fr.ts`, affichée via `const t = useTranslation()` (`@/i18n`).
  La langue suit l'appareil, anglais par défaut. Les contenus des activités ne sont pas traduits.

## Où on en est
<!-- Mis à jour en fin de session : date — état actuel — prochaine étape — blocages -->
- 2026-11-11 — Projet créé (Expo SDK 58, modèle par défaut, git initialisé). Cadrage fait.
  Prochaine étape : nettoyer le modèle Expo et définir le modèle de données « Activité » + les mocks.
  Blocages : aucun.
- 2026-11-12 — Modèle Expo nettoyé (plus d'onglets, simple pile d'écrans). Type `Activity`,
  20 activités mockées et `ActivityProvider` (mock / real) en place. L'écran d'accueil affiche
  le nombre d'activités chargées (écran temporaire). Types, lint et web vérifiés.
  Prochaine étape : écran « Surprends-moi » (tirage au hasard + fiche + lien source).
  Blocages : aucun. Question ouverte : langue de l'interface (anglais ou français ?).
- 2026-11-12 — Brouillon v0.1 de `docs/product.md` (vision long/court terme, jalons M1-M3,
  EPICs + US). Objectif court terme choisi : vitrine portfolio. Backlog géré sans Jira :
  `docs/cockpit/backlog.json` + cockpit HTML qui le lit (à construire après validation).
  Prochaine étape : Thomas relit `docs/product.md` (hypothèses ⚠️ + 4 questions ouvertes),
  puis migration en JSON + cockpit, puis écran « Surprends-moi ».
  Blocages : en attente de la relecture de Thomas.
- 2026-11-13 — `docs/product.md` v0.2 validée : horizon 6 mois, démo en ligne le 1er décembre,
  bilingue EN/FR dans la DoD (nouvelle US-1.5), GitHub Pages, `sources.json` + collecte GitHub Actions,
  LLM ciblé hors MVP, comptes optionnels (E8), Instagram hors app (E13).
  Prochaine étape : migrer le backlog en `docs/cockpit/backlog.json` + cockpit HTML, puis US-1.5 (i18n)
  et écran « Surprends-moi ».
  Blocages : aucun. À faire par Thomas avant M2 : rendre le dépôt public (requis par GitHub Pages).
- 2026-11-13 (fin de session) — Cockpit minimal en place : backlog dans `docs/cockpit/backlog.json`
  (source de vérité), affiché par `docs/cockpit/index.html` (voir avec `npx serve docs/cockpit`).
  US-1.5 faite : interface bilingue EN/FR (`src/i18n/`, hook `useTranslation()`), vérifiée sur le web
  (FR, EN, repli anglais). Pas encore testée sur téléphone (Expo Go). M1 : 1/8 US. J-18 avant la démo.
  Prochaine étape : écran « Surprends-moi » (US-1.1 tirage, US-1.2 relancer, US-2.1/2.2 fiche + lien).
  Blocages : aucun. Rien n'est poussé sur GitHub.
- 2026-11-15 — Mise à niveau du harnais (sans US) : scripts `typecheck` et `check`, CI GitHub Actions verte,
  déclaration des imports CSS pour la CI, US-1.6 « premiers tests » ajoutée au backlog (le projet n'a aucun test),
  modèle de PR. Le dépôt est sur GitHub et à jour. Désormais : une US = une branche `us-<id>-<slug>` = une PR.
  Prochaine étape : US-4.2 (cockpit public) toujours `in_progress` depuis le 13/11 — à clore ou reprendre ;
  puis l'écran « Surprends-moi » (US-1.1, US-1.2, US-2.1/2.2).
  Blocages : aucun.

## Décisions
<!-- Claude ajoute ici les choix importants : date — décision — pourquoi -->
- 2026-11-11 — Nom : `city-roulette`. Pourquoi : colle à la vision « roulette » et parle à un public international (portfolio).
- 2026-11-11 — Cible V1 : Parisiens 25-35 ans. Pourquoi : usage récurrent (soir / week-end), Paris d'abord.
- 2026-11-11 — MVP = roulette uniquement. Liste filtrable puis swipe viendront après. Pourquoi : c'est le cœur de la vision et le plus simple ; les 3 modes partagent les mêmes données, donc les suivants coûteront peu.
- 2026-11-11 — Stack Expo + Expo Router + TypeScript, données mockées d'abord. Pourquoi : gratuit, fonctionne sans clé.
- 2026-11-11 — Sources : flux RSS officiels, résumé court + lien, pas de copie. Pourquoi : droit d'auteur et CGU des blogs.
- 2026-11-12 — `ActivityProvider` asynchrone (renvoie une Promise), même pour le mock. Pourquoi : la vraie source passera par le réseau ; les écrans n'auront pas à changer.
- 2026-11-12 — Le provider « real » lève une erreur claire tant qu'il n'existe pas. Pourquoi : éviter une liste vide silencieuse difficile à diagnostiquer.
- 2026-11-13 — Horizon produit de 6 mois max ; démo en ligne visée le 1er décembre 2026. Pourquoi : garder un projet tenable en petites sessions. Plan B si retard : reporter le filtre « moment » et l'identité visuelle.
- 2026-11-13 — Interface bilingue EN/FR dès le M1, inscrite dans la DoD. Pourquoi : public parisien + portfolio international ; traduire au fil de l'eau coûte peu avec l'IA.
- 2026-11-13 — Hébergement de la démo sur GitHub Pages (export statique), dépôt rendu public avant M2. Pourquoi : gratuit, même outil que la collecte (GitHub Actions). Plan B : Vercel si le dépôt reste privé.
- 2026-11-13 — Sources recensées dans `sources.json`, collecte automatique par GitHub Actions planifiée. Pourquoi : contourne le CORS, gratuit, ajouter une source sans toucher au code.
- 2026-11-13 — Résumés : cible LLM (Claude) pour la personnalisation, mais hors MVP (règles simples d'abord, `LLM_PROVIDER=mock|claude`). Pourquoi : l'API est payante.
- 2026-11-13 — Cockpit au format commun du harnais (skill `/cockpit`) : `product.md` = vision seule, `backlog.json` v1 = tout ce qui a un id/statut/date (dont décisions D1-D11 et risques R1-R4), `index.html` généré avec les données intégrées. Pourquoi : un seul format pour tous les projets, et le cockpit s'ouvre en double-clic sans serveur.
- 2026-11-13 — Comptes optionnels après le MVP ; likes stockés sur le téléphone d'abord. Pas de réseau social dans l'app ; Instagram comme canal marketing. Pourquoi : un réseau vide dessert la démo, et l'usage de base doit rester sans compte.

## Feuille de route
- [ ] MVP — Roulette
  - [x] Modèle de données `Activity` + ~20 activités mockées à Paris
  - [x] Interface `ActivityProvider` (mock / real) pilotée par `EXPO_PUBLIC_DATA_PROVIDER`
  - [ ] Interface bilingue EN/FR (i18n)
  - [ ] Écran « Surprends-moi » : tirage au hasard + fiche courte + lien vers la source
  - [ ] Filtre « quand » (ce soir / ce week-end)
- [ ] Démo web sur GitHub Pages + README portfolio (cible : 1er décembre 2026)
- [ ] Vraies données : `sources.json` + collecte RSS automatique (GitHub Actions)
- [ ] Mode liste filtrable
- [ ] Mode swipe + likes (local, puis compte optionnel Supabase)
- [ ] Résumés et personnalisation par LLM
- [ ] Plus tard : autres grandes villes (Lyon, Montréal), compte Instagram
