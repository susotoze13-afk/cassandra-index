// country-layer.js — владелец странового слоя индекса (ADR 0067): оверлей
// атрибуции calc/input/countries/<неделя>.json (критерий → страны ISO2 с
// факт-основанием и ссылками на источники недели) → валидация → слияние с
// копией критериев → сигналы и индекс страны той же формулой §7, что регионы
// (engine.attributedSignals/attributedIndex, размерностно-нейтральное ядро).
// Гейт: слой пишется только для недель ≥ PARAMS.countryLayerFrom и не влияет
// на глобальный индекс и регионы; история не бэкфиллится.
// prevIndex страны (первая неделя слоя): прошлая неделя страны → иначе индекс
// её региона → иначе prevGlobal (наследование региона по аналогии с ADR 0038).
// Чистые швы без диска/сети — валидация/слияние/строки/рендер; диск — только
// loadCountryOverlay и справочники (reference.json, data/geo/countries.js, vm,
// кэш в памяти процесса).

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

import { PARAMS } from './params.js';
import { CRITERIA, attributedSignals, attributedIndex } from './engine.js';
import { taxonomyForWeek } from './week-step.js';
// loadWeekParts/renderWeekCombined — presence-gated обвязка частей недели:
// циклический импорт с calc.js безопасен (использование только на вызове).
import { loadWeekParts, renderWeekCombined } from './calc.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);

// --- Справочники (дисковые швы с кэшем; чтение как loadSnapshotPart — vm) ---
let refCache = null;
let geoCountriesCache = null;

export function loadRegionRef() {
  if (!refCache) {
    refCache = JSON.parse(readFileSync(path.join(ROOT, 'data', 'regions', 'reference.json'), 'utf8'));
  }
  return refCache;
}

export function loadGeoCountries() {
  if (!geoCountriesCache) {
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(readFileSync(path.join(ROOT, 'data', 'geo', 'countries.js'), 'utf8'), sandbox);
    geoCountriesCache = sandbox.window.CI_GEO_COUNTRIES || {};
  }
  return geoCountriesCache;
}

// ISO2-страны версии таксономии — union countries её регионов (reference.json).
export function countryIdsFor(taxonomy, ref) {
  const r = ref || loadRegionRef();
  const t = r && r.taxonomies ? r.taxonomies[taxonomy] : null;
  if (!t || !Array.isArray(t.regions)) return [];
  const out = [];
  for (const region of t.regions) {
    for (const iso of region.countries || []) {
      if (!out.includes(iso)) out.push(iso);
    }
  }
  return out;
}

// Регион версии, в который входит страна (первое вхождение в union).
export function regionOfCountry(iso, taxonomy, ref) {
  const r = ref || loadRegionRef();
  const t = r && r.taxonomies ? r.taxonomies[taxonomy] : null;
  if (!t || !Array.isArray(t.regions)) return null;
  for (const region of t.regions) {
    if ((region.countries || []).includes(iso)) return region.id;
  }
  return null;
}

// --- Дисковый шов: оверлей атрибуции недели ---
// calc/input/countries/<неделя>.json → объект оверлея; null, если файла нет
// (недели без слоя — прежнее поведение).
export function loadCountryOverlay(week) {
  const f = path.join(HERE, 'input', 'countries', `${week}.json`);
  if (!existsSync(f)) return null;
  return JSON.parse(readFileSync(f, 'utf8'));
}

// --- Валидация оверлея ---
// overlay: calc/input/countries/<неделя>.json; weekInput: вход недели
// (calc/input/<неделя>.json); ref: data/regions/reference.json.
// → массив ошибок с путями ([] = валиден). Отклоняет: несовпадение недели;
// неизвестный критерий; слепой критерий входа (covered !== true); дубль id
// внутри countries[]; ISO2 вне whitelist версии недели; пустой basis; url
// источника вне источников недели (вход критерия или top-level sources).
export function validateCountryOverlay(overlay, weekInput, ref) {
  const errors = [];
  const input = weekInput || {};
  if (!overlay || typeof overlay !== 'object' || Array.isArray(overlay)) {
    return ['overlay: ожидается объект { week, criteria }'];
  }
  if (overlay.week !== input.week) {
    errors.push(`overlay.week: ${overlay.week} ≠ неделе входа ${input.week}`);
  }
  const criteria = overlay.criteria;
  if (!criteria || typeof criteria !== 'object' || Array.isArray(criteria)) {
    errors.push('overlay.criteria: ожидается объект { <criterionId>: { countries, basis, sources } }');
    return errors;
  }
  const taxonomy = taxonomyForWeek(input.week);
  const whitelist = countryIdsFor(taxonomy, ref);
  // Url источников недели: записи входа критерия + top-level sources.
  const weekUrls = new Set();
  for (const entry of Object.values(input.criteria || {})) {
    for (const s of (entry && entry.sources) || []) {
      if (s && typeof s.url === 'string') weekUrls.add(s.url);
    }
  }
  for (const s of input.sources || []) {
    if (s && typeof s.url === 'string') weekUrls.add(s.url);
  }
  for (const [id, entry] of Object.entries(criteria)) {
    const where = `overlay.criteria.${id}`;
    if (!CRITERIA[id]) {
      errors.push(`${where}: неизвестный критерий`);
      continue;
    }
    const inputEntry = (input.criteria || {})[id];
    if (!inputEntry || inputEntry.covered !== true) {
      errors.push(`${where}: критерий слепой во входе недели (covered !== true)`);
      continue;
    }
    if (!entry || typeof entry !== 'object') {
      errors.push(`${where}: ожидается объект { countries, basis, sources }`);
      continue;
    }
    const countries = entry.countries;
    if (!Array.isArray(countries) || countries.length === 0) {
      errors.push(`${where}.countries: ожидается непустой массив ISO2`);
    } else {
      const seen = new Set();
      for (const iso of countries) {
        if (typeof iso !== 'string' || !/^[A-Z]{2}$/.test(iso)) {
          errors.push(`${where}.countries: '${iso}' не ISO2`);
        } else if (seen.has(iso)) {
          errors.push(`${where}.countries: дубль '${iso}'`);
        } else {
          seen.add(iso);
          if (!whitelist.includes(iso)) {
            errors.push(`${where}.countries: '${iso}' вне whitelist версии ${taxonomy}`);
          }
        }
      }
    }
    if (typeof entry.basis !== 'string' || entry.basis.trim() === '') {
      errors.push(`${where}.basis: ожидается непустая строка-основание`);
    }
    if (!Array.isArray(entry.sources) || entry.sources.length === 0) {
      errors.push(`${where}.sources: ожидается непустой массив url`);
    } else {
      for (const url of entry.sources) {
        if (typeof url !== 'string' || !weekUrls.has(url)) {
          errors.push(`${where}.sources: '${url}' не источник недели`);
        }
      }
    }
  }
  return errors;
}

// --- Слияние атрибуции с копией критериев ---
// → копия weekInput, у покрытых критериев оверлея добавлено поле countries
// (служебные поля оверлея — basis/sources — в критерий не попадают).
// Исходный weekInput не мутируется.
export function mergeCountryAttribution(weekInput, overlay) {
  const input = weekInput || {};
  const criteria = { ...(input.criteria || {}) };
  for (const [id, entry] of Object.entries((overlay && overlay.criteria) || {})) {
    const src = criteria[id];
    if (!src || src.covered !== true || !entry || !Array.isArray(entry.countries)) continue;
    criteria[id] = { ...src, countries: [...entry.countries] };
  }
  return { ...input, criteria };
}

// --- Инвариант «регион ⊇ страна» (ADR 0068) ---
// Критерий, атрибутированный стране, обязан быть виден и региону этой страны:
// иначе региональный индекс и стровой расходятся без объяснения (регион
// russia-belarus 70 при RU 66 — это дефект двух независимых слоёв атрибуции).
// Возвращает копию карты критериев: у записей с countries[] в regions[]
// добавлены регионы этих стран (по таксономии недели); порядок существующих
// регионов сохраняется. Исходная карта не мутируется.
export function expandRegionAttribution(criteria, ref, taxonomy) {
  const r = ref || loadRegionRef();
  const out = {};
  for (const [id, entry] of Object.entries(criteria || {})) {
    if (!entry || entry.covered !== true || !Array.isArray(entry.countries)) {
      out[id] = entry;
      continue;
    }
    const regions = Array.isArray(entry.regions) ? [...entry.regions] : [];
    for (const iso of entry.countries) {
      const region = regionOfCountry(iso, taxonomy, r);
      if (region && !regions.includes(region)) regions.push(region);
    }
    out[id] = { ...entry, regions };
  }
  return out;
}

// --- Дисковый шов: валидный оверлей недели ---
// null — неделя до гейта/без файла (поведение прежнее); { errors } — оверлей
// отклонён; { overlay, ref } — валиден. Один раз прочитанный оверлей нужен
// и регионам (expandRegionAttribution), и строкам стран — не читать дважды.
export function loadValidatedCountryOverlay(week, weekInput) {
  const from = PARAMS.countryLayerFrom;
  if (typeof from !== 'string' || !from || week < from) return null;
  const overlay = loadCountryOverlay(week);
  if (!overlay) return null;
  const ref = loadRegionRef();
  const errors = validateCountryOverlay(overlay, weekInput, ref);
  return errors.length ? { errors } : { overlay, ref };
}

// --- Независимость страновой атрибуции (ADR 0067 п. 8) ---
// Для каждой записи оверлея и каждой заявленной в ней страны считает число
// независимых кластеров источников, на которые опирается атрибуция. Правило
// ADR 0067 п. 8 требует ≥2 кластеров (или primary|OSINT); здесь оно реализовано
// ПРЕДУПРЕЖДЕНИЕМ, а не воротами: запись не блокируется (история не
// переписывается), но редактор видит слабые атрибуции. Кластеры берутся из
// источников недели: record.cluster_id (top-level R55) или record.cluster
// (источники внутри критерия); url вне недели сюда не попадают — их отсекает
// validateCountryOverlay.
// → массив строк-предупреждений (пустой = все атрибуции проходят порог).
export function countryAttributionWarnings(overlay, weekInput) {
  const clusterByUrl = new Map();
  const add = (s) => {
    if (!s || typeof s.url !== 'string') return;
    const c = typeof s.cluster_id === 'string' && s.cluster_id
      ? s.cluster_id
      : (typeof s.cluster === 'string' && s.cluster ? s.cluster : null);
    if (c && !clusterByUrl.has(s.url)) clusterByUrl.set(s.url, c);
  };
  for (const entry of Object.values((weekInput && weekInput.criteria) || {})) {
    for (const s of (entry && entry.sources) || []) add(s);
  }
  for (const s of (weekInput && weekInput.sources) || []) add(s);
  const warnings = [];
  for (const [id, entry] of Object.entries((overlay && overlay.criteria) || {})) {
    if (!entry || !Array.isArray(entry.countries) || !Array.isArray(entry.sources)) continue;
    const clusters = [...new Set(entry.sources.map((u) => clusterByUrl.get(u)).filter(Boolean))].sort();
    if (clusters.length >= 2) continue;
    const list = clusters.length ? clusters.join(', ') : 'кластер не определён';
    for (const iso of entry.countries) {
      warnings.push(
        `${id} / ${iso} — кластеров: ${clusters.length} (${list}), ` +
        `ниже порога ADR 0067 п. 8 (≥2 независимых кластера)`,
      );
    }
  }
  return warnings;
}

// --- Сигналы и индекс страны — формула §7 через размерностно-нейтральное ядро ---
export function countrySignals(mergedCriteria, countryIds, params, week) {
  return attributedSignals(mergedCriteria, countryIds, params, week, 'countries');
}

export function countryIndex(globalOut, unit, params) {
  return attributedIndex(globalOut, unit, params);
}

// --- Построение строк стран недели ---
// week: дата недели; globalOut: {index, internal, delta} расчёта недели;
// weekInput: вход недели; overlay: валидированный оверлей (null → все страны
// слепые); prevSnapshot: опубликованный комбинированный снапшот прошлой недели
// (или null у первой недели слоя); ref: reference.json; params: снапшот чисел.
// → { total, published, rows }: total — число стран версии недели; published —
// страны с ≥1 сигналом (background:false); rows.<ISO2> =
// { index, delta, background, region, signals, name: { ru, en } }.
// prevIndex страны: опубликованный индекс страны прошлой недели, иначе индекс
// её региона прошлой недели, иначе prevGlobal (ADR 0067).
// Строки публикуются ТОЛЬКО для стран, заявленных оверлеем (union countries[]
// его записей): строка без сигналов — это заявленная, но слепая страна
// (background:true, честная пометка); незаявленные страны в блок не входят
// вовсе — отсутствие строки = «данных по стране нет», а не «индекс = фон».
// Публикация всех ~150 стран таксономии с background:true выглядела бы как
// страновой ряд там, где атрибуции не было, — это недопустимо (ADR 0067).
export function buildCountryRows(week, globalOut, weekInput, overlay, prevSnapshot, ref, params) {
  const p = params || PARAMS;
  const taxonomy = taxonomyForWeek(week);
  const ids = countryIdsFor(taxonomy, ref);
  const merged = mergeCountryAttribution(weekInput, overlay);
  const signals = countrySignals(merged.criteria, ids, p, week);
  const claimed = new Set();
  for (const entry of Object.values(overlay.criteria || {})) {
    if (Array.isArray(entry && entry.countries)) {
      for (const iso of entry.countries) claimed.add(iso);
    }
  }
  const prevCountries = prevSnapshot && prevSnapshot.countries && prevSnapshot.countries.rows
    ? prevSnapshot.countries.rows : {};
  const prevRegions = prevSnapshot && prevSnapshot.regions ? prevSnapshot.regions : {};
  const prevGlobal = prevSnapshot && prevSnapshot.global && typeof prevSnapshot.global.index === 'number'
    ? prevSnapshot.global.index : null;
  const geo = loadGeoCountries();
  const rows = {};
  let published = 0;
  for (const iso of [...claimed].sort()) {
    const region = regionOfCountry(iso, taxonomy, ref);
    const sig = signals[iso];
    const prevCountryIndex = prevCountries[iso] && typeof prevCountries[iso].index === 'number'
      ? prevCountries[iso].index : null;
    const prevRegionIndex = region && prevRegions[region] && typeof prevRegions[region].index === 'number'
      ? prevRegions[region].index : null;
    const prevIndex = prevCountryIndex != null ? prevCountryIndex
      : (prevRegionIndex != null ? prevRegionIndex : prevGlobal);
    const r = countryIndex(
      { index: globalOut.index, internal: globalOut.internal, delta: globalOut.delta },
      { ...(sig || { nReg: 0 }), prevIndex, prevGlobal },
      p,
    );
    if (!r.background) published += 1;
    const name = geo[iso] && geo[iso].name ? { ru: geo[iso].name.ru, en: geo[iso].name.en }
      : { ru: iso, en: iso };
    rows[iso] = {
      index: r.index,
      delta: r.delta,
      background: r.background,
      region,
      signals: sig ? sig.nReg : 0,
      name,
    };
  }
  return { total: ids.length, published, rows };
}

// --- Рендер части countries.js (форма генератора снапшотов) ---
export function renderCountryPart(week, rows) {
  const header = 'window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };\n'
    + '(function () {\n'
    + `  var s = window.CI_DATA.snapshots[${JSON.stringify(week)}] = window.CI_DATA.snapshots[${JSON.stringify(week)}] || {};\n`;
  const footer = '})();\n';
  return `${header}  s.countries = ${JSON.stringify(rows, null, 2)};\n${footer}`;
}

// --- Дозапись странового слоя недели (дисковый шов) ---
// Пишет часть data/<неделя>/countries.js и пересобирает week.js из дисковых
// частей через loadWeekParts/renderWeekCombined (детерминированно); глобальные
// и региональные части не трогает. rows — { total, published, rows } из
// buildCountryRows: writeWeek передаёт свежий расчёт runWeek (internal глобала
// на диске не сохранён, на диске его не восстановить). root — шов тестов на
// временном дереве (по умолчанию корень репозитория).
// Ворота перед записью: строка страны обязана нести числовые index (0..100) и
// delta. Ловит вызов с неверной формой globalOut (раньше писал null и ломал
// week.js, что обнаруживал только public-export).
export function validateCountryRows(rows) {
  const errors = [];
  const map = rows && rows.rows;
  if (!map || typeof map !== 'object' || Array.isArray(map)) return ['rows.rows: object required'];
  for (const [iso, row] of Object.entries(map)) {
    if (!/^[A-Z]{2}$/.test(iso)) errors.push(`rows.${iso}: ISO2 required`);
    if (!row || typeof row !== 'object') { errors.push(`rows.${iso}: object required`); continue; }
    if (typeof row.index !== 'number' || !Number.isFinite(row.index) || row.index < 0 || row.index > 100) {
      errors.push(`rows.${iso}.index: 0..100`);
    }
    if (typeof row.delta !== 'number' || !Number.isFinite(row.delta)) {
      errors.push(`rows.${iso}.delta: number`);
    }
    if (typeof row.background !== 'boolean') errors.push(`rows.${iso}.background: boolean`);
    if (!Number.isInteger(row.signals) || row.signals < 0) errors.push(`rows.${iso}.signals: int >= 0`);
  }
  return errors;
}
export function writeCountryLayer(week, rows, root = ROOT) {
  const rowErrors = validateCountryRows(rows);
  if (rowErrors.length) {
    throw new Error(`writeCountryLayer: ${week}: строки стран невалидны — ${rowErrors.slice(0, 3).join('; ')}`);
  }
  const dir = path.join(root, 'data', week);
  writeFileSync(path.join(dir, 'countries.js'), renderCountryPart(week, rows), 'utf8');
  const parts = loadWeekParts(week, root);
  if (!parts) {
    throw new Error(`writeCountryLayer: частей недели ${week} нет на диске — week.js не пересобран`);
  }
  writeFileSync(path.join(dir, 'week.js'), renderWeekCombined(week, parts), 'utf8');
}
