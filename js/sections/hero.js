// Секция hero (js/render.js регистрирует render как 'hero'): живые данные недели
// (глобальный индекс, шкала, персональный регион/CTA) на фоне размытого видео-слоя
// (js/sections/hero-media.js) + чистые функции, тестируемые без DOM (tests/hero.test.js).

import { t, date } from '../i18n.js';
import * as risk from '../risk.js';
import * as region from '../region.js';
import { deltaClass } from '../ui.js';
import { getChosenPlace } from '../place.js';
import { initHeroMedia } from './hero-media.js';
import { maybeShowBanner } from '../analytics.js';
import { visibleSnapshotOf, needsPreliminaryNote } from './states.js';

// Δ со знаком: +6 / -3 / 0 (значения не только цветом — §12).
// Не-число (null/NaN) → '0': изменение неизвестно, показываем нейтральное значение.
export function formatDelta(n) {
  if (typeof n !== 'number' || Number.isFinite(n) === false) return '0';
  if (n > 0) return `+${n}`;
  if (n < 0) return `${n}`;
  return '0';
}

export function deltaArrow(n) {
  if (typeof n !== 'number' || Number.isFinite(n) === false) return '→';
  if (n > 0) return '↑';
  if (n < 0) return '↓';
  return '→';
}

// R02 — запись региона с background:true — слепой регион (нет региональных сигналов):
// его Δ по построению равна глобальной и не подаётся как региональная динамика.
// Флаг обязателен только в новых записях; отсутствие = false (старые данные, §контракт).
export function isBackgroundRegion(rdata) {
  return rdata?.background === true;
}

// Место в строке города: выбранный город/столица (если он относится к этому
// региону) или админцентр региона. Чистый шов — тестируется без DOM.
// Для страны со столицей chosen.name = capital, без столицы (IL/PS) — название
// страны: регион выбран верно, чужой админцентр не подставляется.
export function displayedPlace(reg, chosen, lang) {
  if (chosen && chosen.region === reg.id) return chosen.name[lang];
  return reg.city[lang];
}

// Демо-маппинг координат → один из регионов таксономии v2 (ADR 0028) — грубые
// bounding-box, без tz-базы. Порядок задаёт приоритет: специфичные области
// (Кавказ, Средняя Азия) раньше перекрывающих их макрорегионов, catch-all
// «Европа (ЕС и Север)» — после российской и балканской частей. Координаты вне
// справочника → null (ничего не меняем). Столицы каждого региона — якорь теста.
const COORD_BOXES = [
  ['south-caucasus', 38, 44, 40, 51],
  ['central-asia', 40, 56, 46, 88],
  ['middle-east', 12, 42, 25, 63],
  ['ukraine-moldova', 43, 53, 21, 41],
  ['baltic', 54.2, 60, 20, 30],
  ['balkans', 34, 47, 12, 30],
  ['russia-belarus', 48, 82, 19, 180],
  ['eu-north-europe', 36, 72, -25, 40],
  ['east-asia', -12, 55, 95, 180],
  ['south-asia', 5, 40, 60, 95],
  ['north-america', -60, 75, -180, -45],
  ['africa', -40, 37, -20, 52],
];

export function refineRegionFromCoords(lat, lon) {
  if (typeof lat !== 'number' || typeof lon !== 'number') return null;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
  for (const [id, latMin, latMax, lonMin, lonMax] of COORD_BOXES) {
    if (lat >= latMin && lat <= latMax && lon >= lonMin && lon <= lonMax) return id;
  }
  return null;
}

function setDelta(el, value) {
  if (!el) return;
  const val = el.querySelector('[data-role$="-delta-value"]') ?? el;
  val.textContent = `${deltaArrow(value)} ${formatDelta(value)}`;
  el.classList.remove('delta--rise', 'delta--fall', 'delta--same');
  const cls = deltaClass(value);
  if (cls) el.classList.add(cls);
}

// Текст статуса — всегда языком интерфейса; цвет не инлайним (контраст §12).
function setStatus(el, index, lang, lower) {
  if (!el) return;
  const id = risk.status(index);
  el.textContent = id ? t(lang, lower ? `statusLower.${id}` : `status.${id}`) : '';
}

// Кнопки региона в hero ведут к пикеру в секции «Регионы» (там же хост #region-picker):
// прокручиваем к секции и открываем панель её же кнопкой.
function openPickerFromHero() {
  const section = document.querySelector('#regions');
  if (!section) return;
  const reduce = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  const trigger = document.querySelector(
    '#regions [data-role="region-cta"]:not([hidden]), #regions [data-role="region-change"]:not([hidden])',
  );
  if (trigger) trigger.click();
}

// ---------- Рендер секции ----------

export function render(appState) {
  if (typeof document === 'undefined') return;
  const root = document.querySelector('#overview');
  if (!root) return;
  const { lang } = appState;
  const $ = (sel) => root.querySelector(sel);

  if (!root.dataset.heroBound) {
    root.dataset.heroBound = '1';
    $('[data-role="region-change"]')?.addEventListener('click', openPickerFromHero);
    $('[data-role="region-cta"]')?.addEventListener('click', openPickerFromHero);
  }
  // Фоновое видео hero: идемпотентная привязка (root.dataset.heroMediaBound).
  initHeroMedia(root);

  // R14/R59.1: неделя без публикации (insufficient) — числа и даты hero берутся
  // из последнего валидного снапшота (баннер «Historical snapshot» — states.js);
  // качество данных (q) и пометка «Предварительная оценка» — просматриваемой недели.
  const snapshot = visibleSnapshotOf(appState);
  const viewed = appState.snapshot;

  // Глобальный индекс + статус + Δ + шкала + обе даты.
  const g = snapshot?.global;
  const gDelta = $('[data-role="global-delta"]');
  const tick = $('[data-role="global-scale-tick"]');
  if (g) {
    $('[data-role="global-index"]').textContent = String(g.index);
    setStatus($('[data-role="global-status"]'), g.index, lang, false);
    setDelta(gDelta, g.delta);
    gDelta.hidden = false;
    if (tick) tick.style.left = `${Math.max(0, Math.min(100, Number(g.index) || 0))}%`;
  } else {
    // Нет глобальных данных: показываем состояние явно, без прошлых чисел (§7).
    $('[data-role="global-index"]').textContent = '—';
    $('[data-role="global-status"]').textContent = t(lang, 'state.unavailable');
    gDelta.hidden = true;
    if (tick) tick.style.left = '0%';
  }
  // Пометка «Предварительная оценка» (R61) — качество просматриваемой недели.
  const prelim = $('[data-role="preliminary-note"]');
  if (prelim) {
    const show = needsPreliminaryNote(viewed);
    prelim.hidden = !show;
    if (show) prelim.textContent = t(lang, 'hero.preliminary');
  }

  if (snapshot?.published) $('[data-role="meta-published"]').textContent = date(lang, snapshot.published);
  if (snapshot?.through) $('[data-role="meta-through"]').textContent = date(lang, snapshot.through);

  // Персональная карточка региона (живые данные) или CTA в секцию «Регионы».
  const card = $('[data-role="region-card"]');
  const cta = $('[data-role="region-cta"]');
  const regId = appState.region;
  const weekSet = region.regionForTaxonomy(viewed?.regions_taxonomy);
  const inWeek = !!regId && weekSet.some((r) => r.id === regId);
  const emptyHint = $('[data-role="region-empty-hint"]');
  if (!inWeek) {
    card.hidden = true;
    cta.hidden = false;
    if (emptyHint) emptyHint.hidden = false;
  } else {
    card.hidden = false;
    cta.hidden = true;
    if (emptyHint) emptyHint.hidden = true;
    const reg = region.get(regId);
    const chosen = getChosenPlace();
    $('[data-role="region-city"]').textContent = displayedPlace(reg, chosen, lang);
    $('[data-role="region-name"]').textContent = reg.name[lang];
    const stats = $('[data-role="region-stats"]');
    const rdata = snapshot?.regions?.[regId];
    if (rdata) {
      stats.hidden = false;
      $('[data-role="region-unavailable"]').hidden = true;
      $('[data-role="region-index"]').textContent = String(rdata.index);
      setStatus($('[data-role="region-status"]'), rdata.index, lang, true);
      // R02: слепой регион — Δ не подаётся как региональная, вместо неё пометка.
      const rDelta = $('[data-role="region-delta"]');
      const bgNote = $('[data-role="region-background"]');
      if (isBackgroundRegion(rdata)) {
        rDelta.hidden = true;
        bgNote.hidden = false;
        bgNote.textContent = t(lang, 'region.background');
      } else {
        bgNote.hidden = true;
        rDelta.hidden = false;
        setDelta(rDelta, rdata.delta);
      }
      card.style.setProperty('--region-tone', `var(${risk.tone(risk.status(rdata.index))})`);
    } else {
      // Региональный снапшот недоступен: глобальный жив, карточка — fallback (R56.1).
      stats.hidden = true;
      const un = $('[data-role="region-unavailable"]');
      un.hidden = false;
      un.textContent = t(lang, 'region.unavailable');
      card.style.setProperty('--region-tone', 'var(--text-muted)');
    }
    $('[data-role="region-note"]').hidden = !chosen;
  }

  // Баннер аналитики — только после ответа на региональное согласие (два toast
  // не наслаиваются), один раз за сессию; внутри — свои ворота (настроен ли счётчик).
  maybeShowBanner({
    lang,
    regionAnswered: region.consent.status().status !== null,
  });
}
