# City Roulette — Vision produit et backlog

> v0.2 — 2026-11-13. Relue et validée par Thomas (v0.1 du 2026-11-12). Les points marqués ⚠️ restent des hypothèses à confirmer en route.
> Le backlog détaillé est dans `docs/cockpit/backlog.json` (source de vérité), affiché par le cockpit HTML.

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
- [ ] Le statut est mis à jour dans `docs/cockpit/backlog.json`.

---

## 3. Backlog

Le backlog (jalons, EPICs, US, statuts) vit dans [`cockpit/backlog.json`](cockpit/backlog.json),
seule source de vérité. Il s'affiche dans le cockpit [`cockpit/index.html`](cockpit/index.html).

Pour le voir en local : `npx serve docs/cockpit`, puis ouvrir http://localhost:3000.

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
