// Оверлей стран недели 2026-12-06 (ADR 0067/0068).
// Страны выводятся из заголовков источников критерия, ISO2 фильтруется whitelist таксономии 2.0.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { validateCountryOverlay } from '../../country-layer.js';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-12-06';
const input = JSON.parse(readFileSync(root + `/calc/input/${WEEK}.json`, 'utf8'));
const ref = JSON.parse(readFileSync(root + '/data/regions/reference.json', 'utf8'));
const urlById = new Map(input.sources.map((s) => [s.id, s.url]));

const COUNTRY_PATTERNS = [
  ['RU', /russia|russian|moscow|putin|kremlin|lavrov/i], ['BY', /belarus|minsk/i],
  ['UA', /ukrain|kyiv|kiev|zelensk/i], ['MD', /moldova|chisinau|transnistria/i],
  ['US', /united states|\bu\.s\.|usa\b|washington|trump|pentagon|hegseth/i], ['GB', /britain|british|united kingdom|london/i],
  ['DE', /germany|german|berlin/i], ['FR', /france|french|paris|macron/i], ['PL', /poland|polish|warsaw/i],
  ['LT', /lithuania/i], ['LV', /latvia/i], ['EE', /estonia/i], ['IR', /iran|tehran|irgc|araghchi/i],
  ['IL', /israel/i], ['PS', /gaza|palestin/i], ['LB', /lebanon|hezbollah|beirut/i], ['SY', /syria/i],
  ['SA', /saudi|riyadh/i], ['YE', /yemen|houthi/i], ['IQ', /iraq|baghdad/i], ['QA', /qatar|doha/i],
  ['AE', /emirates|dubai|uae\b/i], ['EG', /egypt/i], ['TR', /turkiye|turkey|türkiye|ankara/i],
  ['CN', /china|chinese|beijing/i], ['TW', /taiwan|taipei/i], ['JP', /japan/i], ['KP', /north korea/i],
  ['KR', /south korea|korea/i], ['IN', /india|delhi/i], ['PK', /pakistan|islamabad|balochistan/i],
  ['AF', /afghan/i], ['BD', /bangladesh/i], ['KZ', /kazakh/i], ['UZ', /uzbek/i], ['KG', /kyrgyz/i],
  ['TJ', /tajik/i], ['TM', /turkmen/i], ['AM', /armenia|yerevan/i], ['AZ', /azerbaijan|baku/i],
  ['GE', /georgia\b|tbilisi/i], ['RS', /serbia|belgrade/i], ['AL', /albania|tirana/i],
  ['HR', /croatia/i], ['BA', /bosnia/i], ['BG', /bulgaria/i], ['RO', /romania/i], ['GR', /greece|greek/i],
  ['ME', /montenegro/i], ['MK', /macedonia/i], ['SI', /slovenia/i], ['NG', /nigeria/i],
  ['SD', /sudan/i], ['SS', /south sudan/i], ['SO', /somalia/i], ['ET', /ethiopia/i], ['KE', /kenya/i],
  ['CD', /congo/i], ['UG', /uganda/i], ['LY', /libya/i], ['DZ', /algeria/i], ['MA', /morocco/i],
  ['ZA', /south africa/i], ['HT', /haiti/i], ['VE', /venezuela/i], ['MX', /mexico/i], ['CA', /canada/i],
  ['BR', /brazil/i], ['CL', /chile/i], ['CO', /colombia/i], ['PE', /peru/i], ['NO', /norway/i],
  ['SE', /sweden/i], ['FI', /finland/i], ['DK', /denmark/i], ['NL', /netherlands/i], ['BE', /belgium/i],
  ['CH', /switzerland|swiss/i], ['AT', /austria/i], ['ES', /spain|spanish/i], ['IT', /italy|italian/i],
  ['PT', /portugal/i], ['HU', /hungary/i], ['CZ', /czech/i], ['SK', /slovakia/i], ['IE', /ireland/i],
  ['IS', /iceland/i], ['CY', /cyprus/i], ['TH', /thailand/i], ['SG', /singapore/i], ['ID', /indonesia/i],
  ['MY', /malaysia/i], ['PH', /philippines/i], ['MM', /myanmar/i], ['VN', /vietnam/i], ['KH', /cambodia/i],
  ['HK', /hong kong/i], ['AU', /australia/i], ['NZ', /new zealand/i],
];
const whitelist = new Set(ref.taxonomies['2.0'].regions.flatMap((r) => r.countries));
const titleByUrl = new Map(input.sources.map((s) => [s.url, s.title.en]));

const criteria = {};
for (const [id, entry] of Object.entries(input.criteria)) {
  if (!entry || !entry.covered) continue;
  const titles = entry.sources.map((s) => titleByUrl.get(s.url) || '').join(' ');
  const countries = [...new Set(COUNTRY_PATTERNS.filter(([, re]) => re.test(titles)).map(([iso]) => iso))]
    .filter((iso) => whitelist.has(iso));
  if (!countries.length) continue;
  // basis называет источник/сюжет каждой страны (ADR 0075): первые три заголовка,
  // плюс заголовок источника страны, если он не попал в эти три.
  const sourceTitles = entry.sources.map((s) => titleByUrl.get(s.url)).filter(Boolean);
  const basisTitles = sourceTitles.slice(0, 3);
  for (const iso of countries) {
    const re = COUNTRY_PATTERNS.find(([code]) => code === iso)[1];
    if (basisTitles.some((t) => re.test(t))) continue;
    const own = sourceTitles.find((t) => re.test(t));
    if (own) basisTitles.push(own);
  }
  criteria[id] = {
    countries,
    basis: `Атрибуция по источникам недели: ${basisTitles.join('; ')}`,
    sources: entry.sources.map((s) => s.url),
  };
}

const overlay = { week: WEEK, criteria };
mkdirSync(root + '/calc/input/countries', { recursive: true });
writeFileSync(root + `/calc/input/countries/${WEEK}.json`, JSON.stringify(overlay, null, 2), 'utf8');

const errors = validateCountryOverlay(overlay, input, ref);
console.log('criteria', Object.keys(criteria).length, 'errors', errors.length, errors.slice(0, 8));
const ru = Object.entries(criteria).filter(([, v]) => v.countries.includes('RU')).map(([k]) => k);
console.log('RU criteria', ru.join(','));
