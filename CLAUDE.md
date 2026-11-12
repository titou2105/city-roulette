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
- Lancer en local : `npx expo start` (puis scanner le QR code avec Expo Go)
- Lancer dans le navigateur : `npm run web`
- Vérifier les types : `npx tsc --noEmit`
- Linter : `npx expo lint`
- Ajouter un paquet : `npx expo install <paquet>` (jamais `npm install` direct)

## Structure
- `src/app/` — écrans et routes (Expo Router : chaque fichier = un écran)
- `src/components/` — composants réutilisables
- `src/constants/`, `src/hooks/` — thème, hooks
- `src/mocks/` — données fictives réalistes (`activities.ts` : 20 activités à Paris)
- `src/data/` — type `Activity`, interface `ActivityProvider` + implémentations mock/real ;
  les écrans importent uniquement `activityProvider` depuis `@/data`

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

## Décisions
<!-- Claude ajoute ici les choix importants : date — décision — pourquoi -->
- 2026-11-11 — Nom : `city-roulette`. Pourquoi : colle à la vision « roulette » et parle à un public international (portfolio).
- 2026-11-11 — Cible V1 : Parisiens 25-35 ans. Pourquoi : usage récurrent (soir / week-end), Paris d'abord.
- 2026-11-11 — MVP = roulette uniquement. Liste filtrable puis swipe viendront après. Pourquoi : c'est le cœur de la vision et le plus simple ; les 3 modes partagent les mêmes données, donc les suivants coûteront peu.
- 2026-11-11 — Stack Expo + Expo Router + TypeScript, données mockées d'abord. Pourquoi : gratuit, fonctionne sans clé.
- 2026-11-11 — Sources : flux RSS officiels, résumé court + lien, pas de copie. Pourquoi : droit d'auteur et CGU des blogs.
- 2026-11-12 — `ActivityProvider` asynchrone (renvoie une Promise), même pour le mock. Pourquoi : la vraie source passera par le réseau ; les écrans n'auront pas à changer.
- 2026-11-12 — Le provider « real » lève une erreur claire tant qu'il n'existe pas. Pourquoi : éviter une liste vide silencieuse difficile à diagnostiquer.

## Feuille de route
- [ ] MVP — Roulette
  - [x] Modèle de données `Activity` + ~20 activités mockées à Paris
  - [x] Interface `ActivityProvider` (mock / real) pilotée par `EXPO_PUBLIC_DATA_PROVIDER`
  - [ ] Écran « Surprends-moi » : tirage au hasard + fiche courte + lien vers la source
  - [ ] Filtre « quand » (ce soir / ce week-end)
- [ ] Vraies données : lecture des flux RSS de 1-2 blogs (après vérification des CGU)
- [ ] Mode liste filtrable
- [ ] Mode swipe + favoris (Supabase si besoin)
- [ ] Portfolio : captures dans le README, démo web déployée
- [ ] Plus tard : autres grandes villes
