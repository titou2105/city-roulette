// Collecte les sorties à venir des sources actives dans des fichiers JSON embarqués dans l'app.
// Lancé chaque jour par .github/workflows/collect.yml, ou à la main : npm run collect.
// Node lit directement le TypeScript (version 22.18 ou plus), sans aucun paquet npm.
import { readFileSync } from 'node:fs';

import { runCollection } from './collect/run-collection.ts';

const sources = JSON.parse(readFileSync('sources.json', 'utf8'));
// « sv-SE » écrit les dates au format AAAA-MM-JJ.
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });

await runCollection(sources, 'src/data/collected', today);
