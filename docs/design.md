---
# Lu par build.mjs. Accent : un nom (violet, indigo, teal, pink, blue, orange) ou une couleur "#rrggbb".
accent: pink
---

# City Roulette — Design

> Déclinaison du design system commun (`~/projets/harnais/global/skills/design/`, « Verre & lumière »).
> Tout ce qui n'est pas écrit ici suit la base : `principles.md` et `tokens.json`.
> Thème généré : `node ~/projets/harnais/global/skills/design/build.mjs` (ne pas retoucher `src/theme/theme.ts`).

## Personnalité
3 adjectifs qui guident les arbitrages visuels : **spontané**, **nocturne**, **simple**.
En ouvrant l'app, on a envie d'appuyer sur le bouton, pas de réfléchir.

## Accent
- Couleur : **rose** (`#be185d` en clair, `#f472b6` en sombre), pour les néons d'une soirée en ville.
  Choix fait sans atelier (US-2.3), à confirmer par Thomas : décision D14 du backlog.
- Où elle apparaît : bouton principal, moment choisi, lien vers l'article, focus, halo du fond et icône de l'app.
- En changer : l'en-tête ci-dessus, `build.mjs`, puis `npm run icons` (l'icône reprend l'accent).

## Icône
Un dé blanc penché, face cinq, sur l'accent : le hasard, reconnaissable même en 16 px.
Dessinée par `scripts/generate-icons.ts` à partir du thème ; ne pas retoucher les PNG à la main.

## Écrans clés
| Écran | Action principale | Données affichées | États prévus |
|---|---|---|---|
| Accueil | « Surprends-moi » | choix du moment, puis fiche de la sortie tirée | chargement, vide, erreur, fiche |

## Choix spécifiques (écarts à la base)
- 2026-12-28 — Fiche sur une surface pleine (`surface`), pas en verre : le résumé peut dépasser 3 lignes.
- 2026-12-28 — Pas de flou (`expo-blur`) : les surfaces translucides suffisent sur un fond aussi simple, et l'app reste légère.
- 2026-12-28 — Icônes de catégorie en emoji plutôt que Lucide : déjà en place, identiques sur mobile et web.
