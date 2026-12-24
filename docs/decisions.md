# Décisions techniques — City Roulette

> Date — décision — pourquoi. Lu à la demande : contrairement au `CLAUDE.md`, ce fichier n'est pas relu à chaque message.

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
- 2026-12-24 — Tests avec `jest-expo` + React Native Testing Library, dans `src/__tests__/`. Pourquoi : c'est l'outillage documenté par Expo (SDK 58), et il teste aussi bien la logique que les écrans. Hors de `src/app/`, où chaque fichier devient une route.
- 2026-12-24 — `sources.json` à la racine, avec `rssUrl` et `apiUrl`. Pourquoi : la collecte GitHub Actions le lit sans passer par l'app, et la seule source autorisée (Que Faire à Paris) a un flux RSS presque vide alors que son API est complète. Sa licence ODbL impose de citer la source et de publier sous ODbL la base qu'on en tire (à respecter dans l'US-5.2).
- 2026-12-24 — Collecte de Que Faire à Paris par `npm run collect` (script TypeScript lancé par Node, sans dépendance), qui écrit `src/data/collected/que-faire-a-paris.json`, embarqué dans l'app. Pourquoi : pas de serveur, pas d'appel réseau dans l'app. La collecte s'arrête sans écraser le fichier si elle trouve moins de 100 sorties.
- 2026-12-24 — Tri des sorties réelles : écartées si elles ont l'étiquette « Enfants » ou un public sans adultes, si elles n'ont pas de lieu nommé, ou seulement des étiquettes de thème (Solidarité, Santé…). Pourquoi : la cible a 25-35 ans et cherche une sortie. Les prix restent « gratuit », « gratuit sous condition » ou « payant » : la source ne donne pas de montant fiable.
- 2026-12-24 — Dates gardées en texte, en heure de Paris, sans décalage horaire. Pourquoi : la source écrit « +02:00 » même en hiver, alors que l'heure écrite est la bonne ; convertir décalerait les séances d'une heure.
- 2026-12-24 — Filtre par date : on écrit l'heure actuelle en heure de Paris (`Intl`, sans dépendance) et on compare des textes. Une séance appartient au jour où elle commence ; sans heure de fin, elle compte comme finie dès son début. Pourquoi : le plus simple, sans piège de changement d'heure, et on ne propose jamais une sortie peut-être terminée.
