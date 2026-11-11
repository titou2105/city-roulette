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
- `src/mocks/` — données fictives réalistes (à créer)
- `src/data/` — interface du fournisseur d'activités + implémentations mock/real (à créer)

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

## Décisions
<!-- Claude ajoute ici les choix importants : date — décision — pourquoi -->
- 2026-11-11 — Nom : `city-roulette`. Pourquoi : colle à la vision « roulette » et parle à un public international (portfolio).
- 2026-11-11 — Cible V1 : Parisiens 25-35 ans. Pourquoi : usage récurrent (soir / week-end), Paris d'abord.
- 2026-11-11 — MVP = roulette uniquement. Liste filtrable puis swipe viendront après. Pourquoi : c'est le cœur de la vision et le plus simple ; les 3 modes partagent les mêmes données, donc les suivants coûteront peu.
- 2026-11-11 — Stack Expo + Expo Router + TypeScript, données mockées d'abord. Pourquoi : gratuit, fonctionne sans clé.
- 2026-11-11 — Sources : flux RSS officiels, résumé court + lien, pas de copie. Pourquoi : droit d'auteur et CGU des blogs.

## Feuille de route
- [ ] MVP — Roulette
  - [ ] Modèle de données `Activity` + ~20 activités mockées à Paris
  - [ ] Interface `ActivityProvider` (mock / real) pilotée par `EXPO_PUBLIC_DATA_PROVIDER`
  - [ ] Écran « Surprends-moi » : tirage au hasard + fiche courte + lien vers la source
  - [ ] Filtre « quand » (ce soir / ce week-end)
- [ ] Vraies données : lecture des flux RSS de 1-2 blogs (après vérification des CGU)
- [ ] Mode liste filtrable
- [ ] Mode swipe + favoris (Supabase si besoin)
- [ ] Portfolio : captures dans le README, démo web déployée
- [ ] Plus tard : autres grandes villes
