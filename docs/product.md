# City Roulette — Vision produit et backlog

> v0.2 — 2026-11-13. Relue et validée par Thomas (v0.1 du 2026-11-12). Les points marqués ⚠️ restent des hypothèses à confirmer en route.
> Une fois validé, le backlog sera migré dans `docs/cockpit/backlog.json` (source de vérité) et affiché dans le cockpit HTML.

---

## 1. Vision long terme

### Le problème
« On fait quoi ce soir ? » Les idées de sorties existent (blogs, Instagram, newsletters), mais elles sont
**éparpillées** et **trop nombreuses**. Résultat : on scrolle, on hésite, et on finit par ne rien faire
ou refaire la même chose.

### Pour qui
- **Cœur de cible** : actifs urbains de 25-35 ans, à Paris d'abord, qui sortent souvent mais manquent d'idées
  ou de temps pour chercher.
- **Moment d'usage** : le soir même ou en préparant le week-end, souvent sur mobile, parfois à plusieurs.

### La promesse
**Décider en 10 secondes.** Un bouton, une sortie, une fiche courte, un lien vers l'article du blog
qui l'a repérée. Si ça ne plaît pas, on relance.

### Ce que l'app peut devenir (horizon 6 mois max, jusqu'à mai 2027)
- **3 façons de choisir**, sur les mêmes données :
  - 🎰 **Roulette** : « Surprends-moi » (le cœur, le MVP).
  - 📋 **Liste filtrable** : quand on veut garder la main (quand, budget, catégorie, quartier).
  - 👆 **Swipe** : on fait défiler, on garde ce qui plaît.
- **Likes, favoris** et historique (« déjà fait / à refaire »), enregistrés sur le téléphone d'abord.
- **Compte optionnel** : retrouver ses likes et préférences sur plusieurs appareils.
- **Personnalisation légère** : goûts, budget, « avec qui » (seul, en couple, entre amis), et résumés adaptés par un LLM.
- **Plusieurs grandes villes** : Paris → Lyon → Montréal (clin d'œil au projet Canada, et marché francophone).
- **Partage** : envoyer une sortie à un ami en un geste.
- **Bilingue EN/FR** dès le départ.
- **Hors app** : un compte Instagram qui publie un « top du moment » pour faire connaître l'app.

### Ce qu'on ne fera pas
- ❌ Copier les articles des blogs : on **résume en 2 phrases et on renvoie vers eux** (on leur apporte du trafic).
- ❌ Produire nos propres contenus éditoriaux.
- ❌ Réservation, billetterie, paiement.
- ❌ Réseau social dans l'app (profils publics, commentaires, notes). Le compte sert seulement à sauvegarder ses données.
- ❌ Fonctions payantes, tant que le projet est un side project.

### Principes produit
1. **Moins de choix, plus de décisions** : chaque écran doit réduire l'hésitation, pas l'augmenter.
2. **Respect des sources** : toujours le nom du blog et le lien, jamais de copie.
3. **Gratuit et sans compte** pour l'usage de base ; le compte est un bonus, jamais une obligation.
4. **Mobile d'abord**, mais une version web qui marche (pour la démo).

---

## 2. Vision court terme

### Objectif
Avoir une **vitrine portfolio** : une démo web en ligne, propre, avec un README en anglais qui
raconte le produit et montre le travail (produit + tech + IA).

### Critères de succès
- [ ] Une **URL publique** où n'importe qui peut lancer la roulette, sans installer quoi que ce soit.
- [ ] Un tirage s'affiche en **moins d'une seconde**, et chaque fiche a un **nom de blog et un lien source**.
- [ ] Le **README** contient : pitch, captures (ou GIF), stack, comment lancer en local, et ce document de vision.
- [ ] À la fin du jalon M3, la démo affiche des **vraies sorties** issues d'au moins 1 blog.

### Dans le périmètre / hors périmètre
| Dans le périmètre (MVP) | Hors périmètre (plus tard) |
|---|---|
| Roulette + fiche + lien source | Liste filtrable, swipe |
| Filtre « ce soir / ce week-end » | Likes, comptes, Supabase |
| Interface bilingue EN/FR | Résumés par LLM (Claude) |
| Données mock, puis 1-2 flux RSS | Autres villes, compte Instagram |
| Démo web déployée gratuitement | Publication sur les stores (App Store / Play Store) |
| README + captures | Personnalisation, notifications |

### Choix de séquencement
Comme la priorité est la **vitrine**, on **déploie tôt, sur les données mock** (jalon M2), avant de
brancher les vraies données (jalon M3). Avantage : un lien à montrer très vite, et chaque amélioration
ensuite est visible en ligne.

### Plan par jalons
Estimation en sessions de travail (S = 1 session, M = 2, L = 3+).

| Jalon | Objectif | EPICs | Estimation ⚠️ | Date cible |
|---|---|---|---|---|
| **M1 — Roulette jouable** | L'expérience cœur marche en local, sur mock, en EN/FR | E1, E2 | ~5 sessions | — |
| **M2 — Démo en ligne** | URL publique + README portfolio | E3, E4 | ~3 sessions | **1er décembre 2026** |
| **M3 — Vraies données** | Sorties réelles issues d'1-2 blogs, collecte automatique | E5 | ~4 sessions | — |

**Plan B si on glisse avant le 1er décembre** : on reporte US-1.3 (filtre par moment) et US-2.3
(identité visuelle) après la démo.

### Definition of Done (DoD)
Une US est « faite » quand :
- [ ] Tous ses critères d'acceptation sont remplis.
- [ ] Les textes affichés existent **en anglais et en français** (aucun texte en dur hors des fichiers de traduction).
- [ ] Les types (`npx tsc --noEmit`) et le linter (`npx expo lint`) passent.
- [ ] Ça a été vérifié dans l'app (web au minimum).
- [ ] Le statut est mis à jour dans le backlog.

---

## 3. Backlog

Format des US : *En tant que … je veux … afin de …*, puis les critères d'acceptation (CA), la taille et le statut.
Statuts possibles : `à faire`, `en cours`, `fait`.

### Jalon M1 — Roulette jouable

#### E1 — Roulette « Surprends-moi »
Le cœur du produit : tirer une sortie au hasard.

- **US-1.1 — Tirer une sortie** · M · à faire
  En tant qu'utilisateur indécis, je veux appuyer sur un bouton « Surprends-moi » afin d'obtenir
  une idée de sortie sans chercher.
  - CA : un appui affiche une activité tirée au hasard parmi celles disponibles.
  - CA : deux tirages d'affilée ne donnent pas la même activité (sauf s'il n'y en a qu'une).
  - CA : un état de chargement s'affiche pendant la récupération des données.
- **US-1.2 — Relancer** · S · à faire
  En tant qu'utilisateur, je veux relancer le tirage si la proposition ne me plaît pas, afin de
  trouver vite une sortie qui me tente.
  - CA : un bouton « Relancer » est visible sur la fiche.
  - CA : les activités déjà vues pendant la session ne reviennent qu'après avoir toutes été vues.
- **US-1.3 — Filtrer par moment** · S · à faire
  En tant qu'utilisateur, je veux choisir « ce soir » ou « ce week-end » avant de tirer, afin de
  n'avoir que des sorties faisables au bon moment.
  - CA : un choix « Ce soir / Ce week-end / Peu importe » est visible avant le tirage.
  - CA : le tirage ne propose que des activités compatibles avec le choix.
- **US-1.4 — Cas d'erreur** · S · à faire
  En tant qu'utilisateur, je veux un message clair si aucune activité n'est disponible ou si le
  chargement échoue, afin de ne pas rester devant un écran vide.
  - CA : un message explicite et un bouton « Réessayer » s'affichent en cas d'erreur.
- **US-1.5 — Interface bilingue EN/FR** · S · à faire
  En tant qu'utilisateur, je veux l'app dans ma langue (anglais ou français), afin de la comprendre
  sans effort.
  - CA : la langue suit celle du téléphone ou du navigateur, avec l'anglais par défaut.
  - CA : tous les textes passent par des fichiers de traduction `en` / `fr`.
  - Note : à faire en premier, pour que chaque écran suivant soit bilingue dès sa livraison (voir DoD).

#### E2 — Fiche activité
Donner juste assez d'infos pour décider, puis renvoyer vers la source.

- **US-2.1 — Lire la fiche** · S · à faire
  En tant qu'utilisateur, je veux voir le titre, le résumé, la catégorie, le quartier et le prix
  indicatif, afin de décider en quelques secondes.
  - CA : le résumé fait 2 phrases maximum.
  - CA : la catégorie et le prix sont affichés de façon visuelle (icône ou badge).
- **US-2.2 — Ouvrir l'article source** · S · à faire
  En tant qu'utilisateur, je veux ouvrir l'article du blog d'un geste, afin d'avoir tous les détails
  (horaires, adresse, réservation).
  - CA : le nom du blog est toujours affiché.
  - CA : le lien s'ouvre dans le navigateur intégré sur mobile et dans un nouvel onglet sur le web.
- **US-2.3 — Identité visuelle minimale** · M · à faire
  En tant que visiteur de la démo, je veux une interface soignée et cohérente, afin d'avoir envie
  de l'utiliser (et que le portfolio soit crédible).
  - CA : palette de couleurs, typographie et icône d'app définies.
  - CA : l'écran fonctionne en thème clair et sombre.

### Jalon M2 — Démo en ligne

#### E3 — Déploiement web
- **US-3.1 — Démo publique** · M · à faire
  En tant que recruteur, je veux ouvrir la démo depuis un lien, afin de tester l'app sans rien installer.
  - CA : l'app est accessible sur une URL publique gratuite.
  - CA : la démo fonctionne sur mobile (navigateur) et sur ordinateur.
  - Note technique : hébergement sur **GitHub Pages**. Conditions : (1) rendre le dépôt public (GitHub
    Pages gratuit ne marche pas sur un dépôt privé) — action de Thomas ; (2) passer l'app en site statique
    (`"output": "static"`) ; (3) régler le sous-chemin `/city-roulette/`. Plan B si le dépôt reste privé : Vercel.
- **US-3.2 — Déploiement automatique** · S · à faire
  En tant que développeur, je veux que chaque push sur `main` mette à jour la démo, afin de ne jamais
  montrer une version périmée.
  - CA : un push sur `main` déclenche le déploiement sans action manuelle (GitHub Actions).

#### E4 — Vitrine portfolio
- **US-4.1 — README portfolio** · M · à faire
  En tant que recruteur, je veux comprendre le projet en 1 minute depuis GitHub, afin d'évaluer le
  travail de Thomas.
  - CA : README en anglais avec pitch, lien de démo, captures ou GIF, stack, lancement en local.
  - CA : un lien vers la vision produit et le cockpit.
- **US-4.2 — Cockpit public** · S · à faire
  En tant que recruteur, je veux voir la vision et le backlog du projet, afin de constater la démarche produit.
  - CA : le cockpit HTML est accessible depuis le README.

### Jalon M3 — Vraies données

#### E5 — Sorties réelles depuis les blogs (RSS)
- **US-5.1 — Recenser les sources** · M · à faire
  En tant que porteur du projet, je veux une liste des blogs et sites d'activités parisiens, avec leurs
  conditions d'utilisation et leur flux RSS, afin de n'utiliser que des sources autorisées.
  - CA : un fichier `sources.json` liste chaque source : nom, ville, URL du flux RSS, CGU compatibles
    (oui/non), statut (`active`, `à étudier`, `refusée`) et raison.
  - CA : au moins 5 sources étudiées, au moins 1 active.
  - CA : ajouter une source = ajouter une ligne dans `sources.json`, sans toucher au code.
- **US-5.2 — Lire un flux RSS** · L · à faire
  En tant qu'utilisateur, je veux voir des sorties réelles et récentes, afin que les propositions soient
  vraiment faisables.
  - CA : `EXPO_PUBLIC_DATA_PROVIDER=real` affiche des activités issues d'au moins 1 blog.
  - CA : chaque activité garde le lien et le nom du blog.
  - CA : la collecte est **automatique** : une tâche GitHub Actions planifiée lit toutes les sources
    `active` de `sources.json` (ex. une fois par jour) et produit un fichier JSON que l'app lit.
  - Note technique : un navigateur ne peut souvent pas lire directement le flux d'un autre site
    (restriction « CORS »), d'où la collecte côté GitHub Actions (gratuit).
- **US-5.3 — Classer et résumer** · L · à faire
  En tant qu'utilisateur, je veux que chaque sortie réelle ait une catégorie, un moment et un résumé court,
  afin que la roulette et le filtre fonctionnent comme avec les mocks.
  - CA : chaque article est converti au format `Activity`.
  - Décision : **cible = LLM (Claude)**, qui ouvre aussi la porte à la personnalisation (E9). Mais **pas
    dans le MVP** : règles simples d'abord, derrière `LLM_PROVIDER=mock|claude`.
    ⚠️ L'API Claude est payante (quelques centimes par collecte avec un petit modèle).

### Après le MVP (EPICs seulement, pas encore découpés)
- **E6 — Mode liste filtrable** : parcourir et filtrer (quand, budget, catégorie, quartier).
- **E7 — Mode swipe** : faire défiler les sorties, garder celles qui plaisent.
- **E8 — Likes, préférences et compte** : liker et garder ses sorties, enregistrer ses préférences.
  Étape 1 : sur le téléphone, sans compte. Étape 2 : compte optionnel (Supabase) pour synchroniser.
- **E9 — Personnalisation** : goûts, budget, « avec qui » ; résumés et propositions adaptés par LLM.
- **E10 — Multi-villes** : Lyon, Montréal… (une ville = une liste de sources).
- **E11 — Partage** : envoyer une sortie à un ami.
- **E12 — App mobile publiée** : build EAS et publication sur les stores.
- **E13 — Compte Instagram « top du moment »** : canal marketing hors app. Publier régulièrement une
  sélection issue des données de l'app, avec nos propres visuels (jamais les photos des blogs) et les
  sources citées.

---

## 4. Questions tranchées (2026-11-13)
1. **Langue** : bilingue EN/FR dès le M1, inscrit dans la DoD (US-1.5).
2. **Calendrier** : démo en ligne (fin M2) le **1er décembre 2026**.
3. **Résumés** : cible LLM (Claude), hors MVP ; règles simples d'abord (US-5.3).
4. **Villes suivantes** : Lyon puis Montréal.
5. **Comptes** : optionnels, après le MVP ; likes sur le téléphone d'abord (E8).
6. **Social** : pas de réseau social dans l'app ; un compte Instagram hors app (E13).
7. **Hébergement** : GitHub Pages, ce qui suppose un dépôt public (US-3.1).

## 5. Questions ouvertes
- Aucune pour l'instant.
