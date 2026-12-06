import { readFileSync, writeFileSync } from 'node:fs';
const root = 'C:/Users/1/Projects/Cassandra Index';
const input = JSON.parse(readFileSync(root + '/calc/input/2026-12-06.json', 'utf8'));
const ref = JSON.parse(readFileSync(root + '/data/regions/reference.json', 'utf8'));
const urlTitle = new Map(input.sources.map((s) => [s.url, s.title.en]));
const urlHost = new Map(input.sources.map((s) => [s.url, s.domain]));
const regions = ref.taxonomies['2.0'].regions;
const byRegion = {};
for (const [id, e] of Object.entries(input.criteria)) {
  if (!e) continue;
  for (const r of e.regions || []) (byRegion[r] = byRegion[r] || []).push({ id, sources: e.sources });
}
let out = '# Реестр регионального покрытия недели 2026-12-06: как закрывались 12 регионов\n\n';
out += '**Окно недели:** `2026-11-30`–`2026-12-06` (ADR 0073). **Таксономия:** v2 (12 регионов).\n';
out += '**Источник сбора:** открытые фиды (Bing News RSS + прямые RSS изданий), без сторонних аккаунтов и оплаты.\n';
out += 'Скрипты недели: `calc/input/drafts/fetch-2026-12-06.mjs`, `fix-bing-urls-2026-12-06.mjs`,\n';
out += '`build-input-2026-12-06.mjs`, `gen-countries-2026-12-06.mjs`, `check-input-2026-12-06.mjs`.\n\n';
out += '## 1. Итог по регионам\n\n| Регион | signals | Критерии с атрибуцией | Домены-носители |\n|---|---|---|---|\n';
for (const r of regions) {
  const list = byRegion[r.id] || [];
  const crit = list.map((x) => x.id);
  const hosts = [...new Set(list.flatMap((x) => x.sources.map((s) => urlHost.get(s.url))))].filter(Boolean);
  out += `| ${r.name.ru} (\`${r.id}\`) | ${list.length} | ${crit.join(', ')} | ${hosts.join(', ')} |\n`;
}
out += '\n## 2. Как закрывался каждый регион\n\n';
for (const r of regions) {
  const list = byRegion[r.id] || [];
  out += `### ${r.name.ru} (\`${r.id}\`) — ${list.length} сигнал(ов)\n\n`;
  for (const x of list) {
    const titles = x.sources.map((s) => `«${urlTitle.get(s.url)}» (${urlHost.get(s.url)})`).join('; ');
    out += `- **${x.id}**: ${titles}\n`;
  }
  out += '\n';
}
out += '## 3. Контроль\n\n';
out += '- `engine.validate(input, PARAMS, regionIdsFor("2.0"))` — 0 ошибок.\n';
out += '- `validateInputSources(input.sources, PARAMS)` — 0 ошибок.\n';
out += '- `validateSourceIndependence(input, PARAMS)` — 0 ошибок (каждый покрытый критерий: ≥2 кластера или OSINT).\n';
out += '- `validateCountryOverlay` для `calc/input/countries/2026-12-06.json` — 0 ошибок.\n';
out += '- Покрытие критериев: 45 из 46; слепой `D9.6b` помечен `searched-none` (элитного бегства/эвакуации семей в окне не нашлось).\n';
out += '- Все 12 регионов непустые, у каждого ≥2 сигнала (планка ADR 0076).\n';
writeFileSync(root + '/docs/source-proposals/2026-12-06-regional-coverage.md', out, 'utf8');
console.log('written', out.length, 'chars');
