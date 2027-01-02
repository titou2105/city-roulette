# City Roulette — Vision produit

> v0.6 — 2027-01-02. Nouvelle direction validée par Thomas : plus qu'une roulette (D15). Les points marqués ⚠️ restent des hypothèses à confirmer en route.
> Le backlog (jalons, EPIC, US, décisions, risques) vit dans `docs/cockpit/backlog.json`, pas ici.
> Cockpit : `docs/cockpit/index.html` (double-clic).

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
**Trouver sa sortie à Paris, à sa façon : au hasard, en parcourant ou en se laissant guider.** Toujours en
quelques secondes, avec une fiche courte et un lien vers la source qui a repéré la sortie.

### Ce que l'app peut devenir (horizon 6 mois max, jusqu'à mai 2027)
- **Plusieurs façons de trouver**, sur les mêmes données et avec les mêmes filtres :
  - 🎰 **Roulette** : « Surprends-moi ». La signature de l'app et son écran d'accueil ; elle peut aussi tirer dans une sélection.
  - 📋 **Liste filtrable** : quand on veut garder la main (moment, type, prix, arrondissement).
  - ✨ **Sélections toutes prêtes** : « Dernière chance », « Gratuit sans réserver »…
  - 📍 **Près de moi** : les sorties les plus proches d'abord.
  - ⚔️ **Duel** ⚠️ : deux sorties face à face, on garde la meilleure jusqu'à la dernière.
  - 👆 **Swipe**, plus tard : il n'a d'intérêt qu'avec les favoris.
- **Likes, favoris** et historique (« déjà fait / à refaire »), enregistrés sur le téléphone d'abord.
- **Compte optionnel** : retrouver ses likes et préférences sur plusieurs appareils.
- **Personnalisation légère** : goûts, budget, « avec qui » (seul, en couple, entre amis), et résumés adaptés par un LLM.
- **Plusieurs grandes villes** : Paris → Lyon → Montréal (marché francophone).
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
   Une liste s'ouvre donc déjà réduite au moment choisi, et on peut toujours tirer au sort dedans.
2. **Respect des sources** : toujours le nom de la source et le lien, jamais de copie.
3. **Gratuit et sans compte** pour l'usage de base ; le compte est un bonus, jamais une obligation.
4. **Mobile d'abord**, mais une version web qui marche (pour la démo).

---

## 2. Vision court terme

### Objectif
Passer de la roulette à un vrai outil pour **trouver une sortie** : parcourir, filtrer, tirer au sort dans sa
sélection. La démo en ligne reste la **vitrine portfolio** du projet (produit + tech).

### Critères de succès
- [ ] Depuis l'accueil, on ouvre la liste du moment choisi **en un geste**.
- [ ] On combine moment, type, prix et arrondissement, et le **nombre de résultats** est toujours visible.
- [ ] On peut **tirer au sort dans sa sélection**.
- [ ] Chaque sortie affiche sa **prochaine date**, le **nom de la source et un lien**.

### Dans le périmètre / hors périmètre
| Dans le périmètre | Hors périmètre (plus tard) |
|---|---|
| Liste des sorties, avec leur prochaine date | Swipe, likes, comptes, Supabase |
| Filtres : moment, type, prix, arrondissement | Filtre par montant, ambiance, « avec qui » (données absentes ou peu fiables) |
| Roulette dans la sélection | Résumés par LLM (Claude) |
| Ensuite : sélections toutes prêtes, près de moi, duel | Autres villes, compte Instagram |
| | Publication sur les stores, notifications |

### Choix de séquencement
La liste d'abord, parce que tout le reste s'appuie dessus : les filtres la réduisent, la roulette tire dedans, et les
autres façons de trouver réutilisent les mêmes filtres. On commence par ce que les données permettent déjà, avant
d'en collecter de nouvelles (réservation, coordonnées). Le détail des jalons est dans le cockpit.

### Rythme et estimation
Petites sessions, le soir ou le week-end. Tailles : S = 1 session, M = 2, L = 3+.

### Definition of Done (DoD)
Une US est « faite » quand :
- [ ] Tous ses critères d'acceptation sont remplis.
- [ ] Les textes affichés existent **en anglais et en français** (aucun texte en dur hors des fichiers de traduction).
- [ ] Les types (`npx tsc --noEmit`) et le linter (`npx expo lint`) passent.
- [ ] Ça a été vérifié dans l'app (web au minimum).
- [ ] Le statut est mis à jour dans `docs/cockpit/backlog.json`.
