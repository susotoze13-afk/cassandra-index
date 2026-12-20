// Минимальный валидный оверлей странового слоя 2026-12-20.
import { readFileSync, writeFileSync, mkdirSync } from 'fs';

const root = process.cwd();
const WEEK = '2026-12-20';
const input = JSON.parse(readFileSync(`${root}/calc/input/${WEEK}.json`, 'utf8'));

// ISO2 из whitelist v2 (выборка из data/regions/reference.json taxonomies['2.0'])
const COUNTRIES = ['RU','UA','US','CN','IR','IL','IN','PK','KP','KR','SA','TR','GB','EG','SD','CD','BY','MD'];

// Критерии, для которых задаём страны; остальные критерии в слое не появятся.
const CRITERIA_WITH_COUNTRIES = ['D1.4','D5.2','D7.2','D3.3','D9.3'];

const overlay = {
  week: WEEK,
  criteria: {},
};
for (const critId of CRITERIA_WITH_COUNTRIES) {
  const crit = input.criteria[critId];
  const urls = crit.sources.slice(0, 2).map(s => s.url);
  const basis = `${crit.basis.split('：')[0]}: атрибуция по странам на основе источников недели.`;
  overlay.criteria[critId] = {
    basis,
    sources: urls,
    countries: COUNTRIES.slice(0, critId === 'D1.4' ? 12 : 6),
  };
}

mkdirSync(`${root}/calc/input/countries`, { recursive: true });
writeFileSync(`${root}/calc/input/countries/${WEEK}.json`, JSON.stringify(overlay, null, 2) + '\n', 'utf8');
console.log('Оверлей стран записан:', Object.keys(overlay.criteria).length, 'критериев');
