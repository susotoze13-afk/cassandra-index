import { readFileSync, writeFileSync } from 'fs';

const root = process.cwd();
const WEEK = '2026-12-20';
const input = JSON.parse(readFileSync(`${root}/calc/input/${WEEK}.json`, 'utf8'));
const overlay = JSON.parse(readFileSync(`${root}/calc/input/countries/${WEEK}.json`, 'utf8'));

// Карта критерий → URL sources
for (const [critId, entry] of Object.entries(overlay.criteria)) {
  const crit = input.criteria[critId];
  if (!crit || !Array.isArray(crit.sources)) continue;
  entry.sources = crit.sources.slice(0, 2).map((s) => s.url);
}

writeFileSync(`${root}/calc/input/countries/${WEEK}.json`, JSON.stringify(overlay, null, 2) + '\n', 'utf8');
console.log('Оверлей стран обновлён');
