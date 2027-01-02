# City Roulette

@AGENTS.md

## En une phrase
Pour les Parisiens de 25-35 ans qui ne savent pas quoi faire ce soir ou ce week-end :
trouver une sortie à sa façon (au hasard, en parcourant une liste filtrable, en se laissant guider), issue de sources reconnues (agenda de la Ville, blogs avec leur accord),
avec une fiche courte et un lien vers l'article source.

## Stack
- Expo SDK 58 + Expo Router + TypeScript (modèle `default` de `create-expo-app`)
- Données : mock par défaut (`src/mocks/`), ou vraies sorties de Que Faire à Paris (lues en ligne, copie embarquée dans `src/data/collected/`)
- Supabase plus tard, seulement si besoin (favoris, comptes)

## Commandes
- Tout vérifier : `npm run check` (types + lint + tests ; lancé aussi par la CI GitHub à chaque push)
- Lancer les tests : `npm test` (un seul fichier : `npx jest pick-random`)
- Lancer en local : `npx expo start` (puis scanner le QR code avec Expo Go)
- Lancer dans le navigateur : `npm run web` (mémoire insuffisante : `npx expo export --platform web` avec `EXPO_PUBLIC_DATA_PROVIDER=real`)
- Vérifier les types : `npm run typecheck`
- Linter : `npm run lint`
- Mettre à jour les vraies sorties : `npm run collect` (réseau, sans clé ; fait chaque matin par `.github/workflows/collect.yml`, qui commite sur `main` ; en local, pour tester seulement : ne pas commiter le résultat ; en mode `real`, l'app affiche le fichier en ligne, pas celui du disque, sauf hors ligne)
- Redessiner les icônes après un changement d'accent : `npm run icons`
- Ajouter un paquet : `npx expo install <paquet>` (jamais `npm install` direct)
- Régénérer le cockpit (après chaque modif de `backlog.json` ou `product.md`) :
  `node ~/projets/harnais/global/skills/cockpit/build.mjs` (`--check` pour vérifier sans générer)
- Voir le cockpit : double-clic sur `docs/cockpit/index.html` (ou `start docs\cockpit\index.html`)

## Structure
- `src/app/` — écrans et routes (Expo Router : chaque fichier = un écran)
- `src/components/` — composants réutilisables
- `src/theme/` — design system : `theme.ts` **généré** (voir `docs/design.md`), mesures, polices, effets ; `src/hooks/` — hooks
- `src/i18n/` — traductions (`en.ts` = référence, `fr.ts`) et hook `useTranslation`
- `src/__tests__/` — tests Jest (jamais dans `src/app/` : chaque fichier y devient un écran)
- `sources.json` — sources étudiées : flux, CGU, statut (`active`, `to-review` = à étudier, `rejected` = refusée), raison.
  `termsCompatible: true` seulement si les conditions ont été lues et l'autorisent ; en cas de doute, `to-review`
- `src/mocks/` — données fictives réalistes (`activities.ts` : 20 activités à Paris)
- `src/data/` — type `Activity`, interface `ActivityProvider` + implémentations mock/real ;
  les écrans importent uniquement `activityProvider` depuis `@/data`
- `src/data/collected/` — sorties réelles, fichier **généré** par `npm run collect`, sous licence ODbL (ne pas le modifier ni le lire en entier : 1,8 Mo)
- `scripts/collect-activities.ts`, `scripts/collect/` — la collecte : `run-collection.ts` lit les sources actives, plus un fichier de conversion par source
- `docs/product.md` — vision produit (texte uniquement)
- `docs/cockpit/backlog.json` — jalons, EPIC, US, décisions, risques (format v1 du harnais, source de vérité)
- `docs/cockpit/index.html` — cockpit **généré** par `build.mjs`, ne jamais le modifier à la main

## Variables d'environnement
Voir `.env.example`. `EXPO_PUBLIC_DATA_PROVIDER=mock|real`.
Les variables `EXPO_PUBLIC_*` sont visibles dans l'app : jamais de secret dedans.
Ne jamais commiter `.env`.

## Conventions du projet
- Contenus des sources : ne jamais copier les articles. Titre + résumé court (2 phrases max,
  reformulé) + lien vers la source + nom de la source. Passer par les flux RSS ou API open data officiels et
  respecter les conditions d'utilisation de chaque site.
- Toute source externe passe par une interface unique (`ActivityProvider`) avec une
  implémentation mock et une réelle, choisie par variable d'environnement.
- Code et README en anglais, commentaires et commits en français.
- Interface bilingue EN/FR (DoD) : aucun texte affiché en dur. Chaque texte est une clé dans
  `src/i18n/en.ts` puis `src/i18n/fr.ts`, affichée via `const t = useTranslation()` (`@/i18n`).
  La langue suit l'appareil, anglais par défaut. Les contenus des activités ne sont pas traduits.

## Où on en est
2027-01-02 — Nouvelle direction validée : plus qu'une roulette (liste, filtres, puis sélections, près de moi, duel). M1 à M3 terminés ; M4 « Explorer » visé le 31 janvier.
Prochaine US : US-6.1 (parcourir les sorties, S), prête. Les résumés par l'IA (US-5.3) sont reportés.
À trancher : D17 (sorties pour seniors), D18 (libellé « Lire l'article »), sans bloquer l'US-6.1. Thomas écrit aux 4 sites « à étudier » (D13), seul moyen d'avoir des restos et des bars.
À surveiller : la collecte a échoué une fois (28/12, l'API de la Ville n'a pas répondu en 60 s) et tourne souvent vers midi au lieu de 5 h.
À vérifier par Thomas sur un vrai téléphone : la démo (https://titou2105.github.io/city-roulette/), et le repli hors ligne dans l'app ouverte avec Expo Go.

## Décisions
Dans `docs/decisions.md` (lu à la demande). Les décisions produit vont dans le backlog.

## Feuille de route
- [x] MVP — Roulette
  - [x] Modèle de données `Activity` + ~20 activités mockées à Paris
  - [x] Interface `ActivityProvider` (mock / real) pilotée par `EXPO_PUBLIC_DATA_PROVIDER`
  - [x] Interface bilingue EN/FR (i18n)
  - [x] Écran « Surprends-moi » : tirage au hasard + fiche courte + lien vers la source
  - [x] Filtre « quand » (ce soir / ce week-end)
- [x] Démo web + README portfolio (cible : 4 janvier 2027)
  - [x] Démo web sur GitHub Pages
  - [x] README portfolio
- [x] Vraies données : `sources.json` + collecte automatique (GitHub Actions)
- [ ] Explorer : liste, filtres, roulette dans la sélection (M4, cible : 31 janvier 2027)
- [ ] Trouver autrement : sélections toutes prêtes, près de moi, duel (M5)
- [ ] Mode swipe + likes (local, puis compte optionnel Supabase)
- [ ] Résumés et personnalisation par LLM
- [ ] Plus tard : autres grandes villes (Lyon, Montréal), compte Instagram
