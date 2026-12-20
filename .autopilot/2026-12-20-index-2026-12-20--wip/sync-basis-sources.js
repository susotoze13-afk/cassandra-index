import { readFileSync, writeFileSync } from 'fs';

const root = process.cwd();
const WEEK = '2026-12-20';
const input = JSON.parse(readFileSync(`${root}/calc/input/${WEEK}.json`, 'utf8'));

for (const [id, c] of Object.entries(input.criteria)) {
  if (!Array.isArray(c.sources) || !c.sources.length) continue;
  const urls = c.sources.map((s) => s.url);
  const oldBasis = Array.isArray(c.basis_sources) ? c.basis_sources : [];
  // Оставляем только те basis_sources, которые всё ещё есть в sources;
  // если не осталось ни одного — берём первые два источника.
  let kept = oldBasis.filter((u) => urls.includes(u));
  if (kept.length === 0) kept = urls.slice(0, 2);
  c.basis_sources = kept;
}

writeFileSync(`${root}/calc/input/${WEEK}.json`, JSON.stringify(input, null, 2) + '\n', 'utf8');
console.log('basis_sources синхронизированы');
