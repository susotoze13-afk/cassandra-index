// Секция «Что это значит для моего региона?» (регистрируется как 'regions'):
// ranked-лист регионов набора недели по индексу убыванию — «где выше риск»
// (ADR 0069 §2: не по |Δ|).
// Семантический ol/li — не карта: карта не может быть единственным источником
// значения. Клик/фокус раскрывает карточку: статус, Δ, драйверы, уверенность
// (с причиной при сниженной), источники — тот же аккордеон-шаблон, что в таске 03
// (переиспользуются чистые швы confidenceInfo/levelLabel и общий аккордеон
// источников buildSourcesAccordion из drivers.js — таск 11).
// Чистые швы (rankedRegions, orderedForDisplay, formatIndex, needsSignalsNote,
// statusLabel) — без DOM, тестируются.

import { t } from '../i18n.js';
import * as risk from '../risk.js';
import * as region from '../region.js';
import { el, deltaClass, createToast } from '../ui.js';
import { loadGeo } from '../geo.js';
import { getChosenPlace, setChosenPlace } from '../place.js';
import { formatDelta, deltaArrow, isBackgroundRegion, displayedPlace, refineRegionFromCoords } from './hero.js';
import { confidenceInfo, levelLabel, driverLabel, buildSourcesAccordion, quoteLookup } from './drivers.js';

// Ranked-лист: все регионы набора отображаемой недели по индексу убыванию;
// при равенстве индекса — по id (ADR 0069 §2), чтобы порядок не зависел от
// порядка справочника и был воспроизводим. Набор — по версии таксономии
// недели (ADR 0028): 6 строк на v1-неделе, 12 на v2. Битые записи
// (нечисловой индекс/Δ) пропускаем — нечисловую дельту в данные не вводить.
export function rankedRegions(snapshot) {
  const regs = snapshot?.regions;
  if (!regs || typeof regs !== 'object') return [];
  const set = region.regionForTaxonomy(snapshot?.regions_taxonomy);
  const rows = [];
  for (const r of set) {
    const d = regs[r.id];
    if (!d || typeof d.index !== 'number' || !Number.isFinite(d.index)) continue;
    if (typeof d.delta !== 'number' || !Number.isFinite(d.delta)) continue;
    rows.push({ id: r.id, ...d });
  }
  rows.sort((a, b) => {
    if (a.index !== b.index) return b.index - a.index;
    if (a.id === b.id) return 0;
    return a.id < b.id ? -1 : 1;
  });
  return rows;
}

// Q16a: личный регион показывается первой строкой в DOM, остальные сохраняют
// строгий порядок по индексу (перестановка, а не вторая сортировка). Чистый
// шов — порядок строк проверяется без DOM.
export function orderedForDisplay(rows, personal) {
  const list = Array.isArray(rows) ? rows : [];
  if (!personal) return list.slice();
  const own = list.filter((r) => r.id === personal);
  if (!own.length) return list.slice();
  return [...own, ...list.filter((r) => r.id !== personal)];
}

// Формат индекса региона — строго из данных (ADR 0069 §2, Q2): 73.4 → «73.4»,
// целое 73 → «73», `.0` не навязывается (образец — formatPp в contribution.js).
// Нечисловое значение — пустая строка: ячейка не рисуется, «NaN» не печатается.
export function formatIndex(value) {
  return typeof value === 'number' && Number.isFinite(value) ? String(value) : '';
}

// Q13: пометка «мало региональных сигналов» при signals < 2. Поле опционально:
// демо-недели его не несут, и отсутствие — это «неизвестно», а не ноль сигналов.
export function needsSignalsNote(row) {
  return typeof row?.signals === 'number' && Number.isFinite(row.signals) && row.signals < 2;
}

// Слово статуса: нижний регистр — для встроенной строки (как в hero), верхний —
// для автономной подписи в карточке региона. Шкала §10 + словарь; вне шкалы — ''.
export function statusLabel(lang, index, lower = true) {
  const id = risk.status(index);
  return id ? t(lang, `${lower ? 'statusLower' : 'status'}.${id}`) : '';
}

// Блок выбора региона в секции «Регионы»: 'card' — личный регион есть в наборе
// отображаемой недели (карточка с индексом и «изменить»), 'cta' — региона нет
// или он вне сетки недели (кнопка «Узнать риск для моего региона →»).
export function personalChooseView(state) {
  const regId = state?.region;
  const set = region.regionForTaxonomy(state?.snapshot?.regions_taxonomy);
  const reg = regId ? region.get(regId) : null;
  const inWeek = !!regId && !!reg && set.some((r) => r.id === regId);
  if (!inWeek) return { mode: 'cta', id: null, reg: null, data: null };
  const data = state?.snapshot?.regions?.[regId] ?? null;
  return { mode: 'card', id: regId, reg, data };
}

// Страновой под-блок «По странам» (R08i): чистый шов — строки опубликованных
// стран из опционального блока snapshot.countries. null без блока / пустых rows
// (недели раньше гейта слоя — под-блок не рендерится, секция прежняя). Строки
// без числовой delta/index пропускаются; сортировка по |Δ|, при равенстве —
// по алфавиту имени; имя — name.ru, fallback name.en, далее ISO2.
export function countryRows(snapshot) {
  const block = snapshot?.countries;
  const data = block && typeof block === 'object' ? block.rows : null;
  if (!data || typeof data !== 'object') return null;
  const rows = [];
  for (const [iso, d] of Object.entries(data)) {
    if (!d || typeof d.delta !== 'number' || !Number.isFinite(d.delta)) continue;
    if (typeof d.index !== 'number' || !Number.isFinite(d.index)) continue;
    const nameRu = d.name && typeof d.name.ru === 'string' ? d.name.ru : '';
    const nameEn = d.name && typeof d.name.en === 'string' ? d.name.en : '';
    rows.push({
      iso,
      name: nameRu || nameEn || iso,
      index: d.index,
      delta: d.delta,
      background: d.background === true,
      region: d.region,
    });
  }
  if (!rows.length) return null;
  rows.sort((a, b) => {
    const byAbs = Math.abs(b.delta) - Math.abs(a.delta);
    if (byAbs !== 0) return byAbs;
    return a.name.localeCompare(b.name, 'ru');
  });
  return rows;
}

// ---------- DOM ----------

function deltaSpan(lang, value, extraClass = '') {
  const span = el('span', `delta ${extraClass}`.trim());
  const cls = deltaClass(value);
  if (cls) span.classList.add(cls);
  span.textContent = `${deltaArrow(value)} ${formatDelta(value)}`;
  span.setAttribute('aria-label', `${t(lang, 'hero.week.change')}: ${formatDelta(value)}`);
  return span;
}

// Пометка для слепого региона (R02): вместо Δ, поданной как региональная динамика,
// — честное объяснение, что индекс несёт глобальный фон. Тон --text-muted (CSS).
function backgroundNote(lang) {
  return el('span', 'region-background', t(lang, 'region.background'));
}

// Пометка «мало региональных сигналов» (Q13, ADR 0069 §2): текст, не только
// цвет — отклонение региона при 0–1 сигнале опирается на узкий набор данных.
function signalsNote(lang) {
  return el('span', 'region-signals-low', t(lang, 'region.signals.low'));
}

// Пометка для слепой страны: вместо Δ — честное объяснение (тот же смысл, что
// у регионов, тон --text-muted через CSS-класс .country-background).
function countryBackgroundNote(lang) {
  return el('span', 'country-background', t(lang, 'country.background'));
}

// Страновой под-блок после ranked-списка (R08i): семантический ul, строка =
// страна + индекс + Δ (у слепой страны — пометка вместо Δ), сортировка по |Δ|
// — на шве countryRows. Строки — только из словаря country.*; a11y-анонс
// через live-регион, как в trend (R63).
function buildCountryBlock(lang, rows) {
  const block = el('div', 'country-block');

  const head = el('h3', 'country-title');
  head.append(el('span', 'country-title-text', t(lang, 'country.title')));
  head.append(el('span', 'country-count', t(lang, 'country.count', { n: rows.length })));
  block.append(head);

  const list = el('ul', 'country-list');
  rows.forEach((row) => {
    const li = el('li', 'country-row');
    li.append(el('span', 'country-name', row.name));
    li.append(el('span', 'country-row-index', `${row.index} ${t(lang, 'hero.index.of')}`));
    li.append(row.background ? countryBackgroundNote(lang) : deltaSpan(lang, row.delta));
    list.append(li);
  });
  block.append(list);
  block.append(el('p', 'country-note', t(lang, 'country.note')));

  const live = document.querySelector('[data-role="a11y-live"]');
  if (live) live.textContent = `${t(lang, 'country.title')}: ${t(lang, 'country.count', { n: rows.length })}`;
  return block;
}

// Источники драйвера — общий аккордеон-шаблон §4.3.1 из drivers.js (таск 11);
// регион оборачивает узлы в .region-driver-sources.
function wrapSourcesAccordion(lang, drv, uid, lookup) {
  const sources = Array.isArray(drv?.sources) ? drv.sources : [];
  const wrap = el('div', 'region-driver-sources');
  if (!sources.length) return wrap;
  const acc = buildSourcesAccordion(lang, sources, `region-src-${uid}`, lookup);
  wrap.append(acc.toggle, acc.list, acc.moreBtn);
  return wrap;
}

// Главные драйверы региона — кратко: лейбл/наблюдение, вклад и уверенность словами,
// причина при сниженной уверенности (общий компонент confidenceInfo, таск 03).
function buildDriverBlock(lang, drv, uid, lookup) {
  const block = el('div', 'region-driver');

  const label = driverLabel(lang, drv);
  if (label) block.append(el('h4', 'region-driver-label', label));
  block.append(el('p', 'region-driver-observation', drv.observation?.[lang] ?? ''));

  const meta = el('p', 'driver-meta');
  const contribution = el('span', 'driver-chip');
  contribution.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.contribution.label')}:`));
  contribution.append(el('span', 'driver-chip-value', levelLabel(lang, 'contribution', drv.contribution)));
  const conf = confidenceInfo(lang, drv);
  const confidence = el('span', 'driver-chip');
  confidence.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.confidence.label')}:`));
  confidence.append(el('span', 'driver-chip-value', conf.word));
  meta.append(contribution, el('span', 'driver-meta-sep', '·'), confidence);
  block.append(meta);
  if (conf.note) block.append(el('p', 'driver-confidence-note', conf.note));

  block.append(wrapSourcesAccordion(lang, drv, uid, lookup));
  return block;
}

// Раскрытая карточка региона (§4.6): статус, Δ, уверенность региона, драйверы, источники.
function buildDetail(lang, row, data, personal, lookup) {
  const detail = el('div', 'region-detail');

  // Статус + индекс + Δ: значения не только цветом — слова и знак рядом с тоном (§12).
  // R02: у слепого региона (background:true) Δ не подаётся как региональная — пометка.
  const head = el('p', 'region-detail-head');
  head.append(el('span', 'status', statusLabel(lang, row.index, false)));
  head.append(el('span', 'region-detail-index', `${formatIndex(row.index)} ${t(lang, 'hero.index.of')}`));
  if (isBackgroundRegion(row)) {
    head.append(backgroundNote(lang));
  } else {
    const d = deltaSpan(lang, row.delta);
    d.append(el('span', 'region-detail-week', ` ${t(lang, 'hero.week.change')}`));
    head.append(d);
  }
  if (needsSignalsNote(row)) head.append(signalsNote(lang));
  detail.append(head);

  // Уверенность по региону — словами; причина — если снапшот её отдаёт (поле
  // confidenceNote на уровне региона; демо-данные пока несут причины на драйверах —
  // они показываются ниже в блоках драйверов через тот же confidenceInfo).
  const conf = confidenceInfo(lang, data);
  const confLine = el('p', 'driver-meta');
  const chip = el('span', 'driver-chip');
  chip.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.confidence.label')}:`));
  chip.append(el('span', 'driver-chip-value', conf.word));
  confLine.append(chip);
  detail.append(confLine);
  if (conf.note) detail.append(el('p', 'driver-confidence-note', conf.note));

  // Приписка про контекстный риск — всегда в карточке (§5.1: индекс привязан к региону).
  detail.append(el('p', 'region-note', t(lang, 'region.note')));

  const drivers = Array.isArray(data?.drivers) ? data.drivers : [];
  if (drivers.length) {
    detail.append(el('h3', 'region-detail-subtitle', t(lang, 'regions.drivers')));
    drivers.forEach((drv, i) => detail.append(buildDriverBlock(lang, drv, `${row.id}-${i}`, lookup)));
  }

  return detail;
}

// ---------- Выбор региона: панель, чипы, поиск, геолокация, согласие ----------
// Перенесено из hero после того, как hero стал только моушен-блоком. Хост
// пикера — статический #region-picker в секции #regions (вне [data-section]),
// поэтому построенная панель переживает перерендер списка регионов.

let panel = null;           // построенный DOM панели (переживает перерендеры)
let panelOpen = false;
let activeOption = -1;      // активный пункт автокомплита
let current = null;         // последний appState (для синхронизации панели)
let lastTrigger = null;     // кнопка, открывшая панель (для возврата фокуса)
let catalog = null;         // ленивый справочник городов/стран (js/geo.js) после загрузки
let geoRequested = false;   // loadGeo запрошен (не повторяем попытку)

function buildPanel(host, state) {
  const lang = state.lang;
  const picker = el('div', 'picker');
  picker.setAttribute('role', 'dialog');
  picker.setAttribute('aria-label', t(lang, 'region.panel.title'));

  const chips = el('div', 'picker-chips');
  chips.dataset.role = 'picker-chips';
  picker.append(chips);

  const input = document.createElement('input');
  input.className = 'picker-input';
  input.type = 'text';
  input.dataset.role = 'picker-input';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.placeholder = t(lang, 'region.panel.search');
  input.setAttribute('aria-label', t(lang, 'region.panel.search'));
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', 'picker-list');
  input.setAttribute('role', 'combobox');
  picker.append(input);

  const list = el('ul', 'picker-list');
  list.id = 'picker-list';
  list.dataset.role = 'picker-list';
  list.setAttribute('role', 'listbox');
  list.hidden = true;
  picker.append(list);

  const row = el('div', 'picker-row');
  const remember = el('button', 'picker-remember');
  remember.type = 'button';
  remember.dataset.role = 'picker-remember';
  remember.setAttribute('role', 'switch');
  remember.setAttribute('aria-checked', 'false');
  remember.append(el('span', '', t(lang, 'region.panel.remember')));
  const geo = el('button', 'picker-geo', t(lang, 'region.panel.geolocate'));
  geo.type = 'button';
  geo.dataset.role = 'picker-geo';
  const hint = el('span', 'picker-hint', t(lang, 'region.panel.remember.hint'));
  const cancel = el('button', 'picker-cancel', t(lang, 'region.panel.cancel'));
  cancel.type = 'button';
  cancel.dataset.role = 'picker-cancel';
  row.append(remember, geo, hint, cancel);
  picker.append(row);

  host.append(picker);
  panel = picker;

  cancel.addEventListener('click', () => closePanel(true));
  remember.addEventListener('click', (e) => {
    const sw = e.currentTarget;
    sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true'));
  });

  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    geo.addEventListener('click', () => {
      // Geolocation — только по клику; отказ: ничего не меняется, без ошибок (R51).
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const id = refineRegionFromCoords(pos.coords.latitude, pos.coords.longitude);
          if (id) pick(id, null);
        },
        () => { /* отказ/таймаут — текущий регион без изменений */ },
        { timeout: 8000 },
      );
    });
  } else {
    geo.hidden = true;
  }

  input.addEventListener('input', () => renderList());
  input.addEventListener('blur', () => {
    // Тап по пункту успевает сработать раньше скрытия (mousedown → blur → click).
    setTimeout(() => {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      activeOption = -1;
    }, 150);
  });
  input.addEventListener('keydown', (e) => {
    const options = listItems();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (list.hidden || !options.length) return;
      e.preventDefault();
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      activeOption = (activeOption + dir + options.length) % options.length;
      paintActive(options);
    } else if (e.key === 'Enter') {
      if (list.hidden || !options.length) return;
      e.preventDefault();
      const idx = activeOption >= 0 ? activeOption : 0;
      options[idx].querySelector('button').click();
    } else if (e.key === 'Escape') {
      // Текст не теряется: список закрывается, ввод остаётся (R50).
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      activeOption = -1;
    }
  });

  renderChips(state);
}

function listItems() {
  return [...panel.querySelectorAll('[data-role="picker-list"] li[data-region]')];
}

function paintActive(options) {
  options.forEach((li, i) => {
    li.classList.toggle('is-active', i === activeOption);
    li.setAttribute('aria-selected', String(i === activeOption));
  });
  options[activeOption]?.scrollIntoView({ block: 'nearest' });
}

function renderChips(state) {
  const host = panel.querySelector('[data-role="picker-chips"]');
  host.replaceChildren();
  // Чипы — по набору отображаемой недели (v1 → 6, v2 → 12), а не по текущему:
  // на старой неделе европейская «europe» остаётся в списке, но выбрать её нельзя
  // (она вне текущей сетки — app.js покажет одноразовый тост).
  const set = region.regionForTaxonomy(state.snapshot?.regions_taxonomy);
  for (const r of set) {
    const b = el('button', 'chip', `${r.name[state.lang]} · ${r.city[state.lang]}`);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(r.id === state.region));
    b.addEventListener('click', () => pick(r.id, null));
    host.append(b);
  }
}

// Ленивый справочник (R16): грузим только при первом открытии пикера; ошибка
// загрузки — тихий откат к встроенному CITIES (region.search без каталога).
function ensureCatalog() {
  if (catalog || geoRequested) return;
  geoRequested = true;
  loadGeo().then((c) => {
    catalog = c;
    const list = panel?.querySelector('[data-role="picker-list"]');
    if (panelOpen && list && !list.hidden) renderList();
  }, () => {
    // Тихий откат: поиск по встроенному CITIES. Флаг снимаем — повторное
    // открытие/ввод даёт вторую попытку подгрузки справочника за сессию.
    geoRequested = false;
  });
}

function renderList() {
  const lang = current.lang;
  const input = panel.querySelector('[data-role="picker-input"]');
  const list = panel.querySelector('[data-role="picker-list"]');
  const q = input.value;
  // R17: поиск идёт от двух символов — и со справочником, и в офлайн-fallback
  // по встроенному CITIES. Пустой/короткий запрос — список скрыт.
  if (q.trim().length < 2) {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    activeOption = -1;
    return;
  }
  const results = region.search(q, catalog);
  list.replaceChildren();
  activeOption = -1;
  if (!results.length) {
    const li = el('li', 'picker-empty', t(lang, 'region.panel.notfound'));
    list.append(li);
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    return;
  }
  results.forEach((c, i) => {
    // regionId един: каталог несёт region_v2, офлайн-fallback — region.
    const rid = c.region_v2 ?? c.region ?? null;
    const rname = c.regionName?.[lang] ?? (rid ? region.get(rid)?.name?.[lang] : null);
    const li = el('li');
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', 'false');
    const b = el('button', '', rname
      ? `${c.name[lang]} · ${rname}`
      : `${c.name[lang]} · ${t(lang, 'region.panel.noregion')}`);
    b.type = 'button';
    if (rid) {
      li.dataset.region = rid;
      // Город — сам себя; страна — свою столицу (нет столицы → название страны);
      // регион из списка — без места (админцентр региона).
      const place = c.type === 'city'
        ? { name: c.name }
        : c.type === 'country'
          ? { name: c.capital ?? c.name }
          : null;
      b.addEventListener('click', () => pick(rid, place));
    } else {
      // Страна вне разбиения — честная пометка, выбора нет (R15.2/R17.1).
      b.disabled = true;
    }
    li.append(b);
    list.append(li);
    if (i === 0 && rid) activeOption = 0;
  });
  if (results.broad) {
    list.append(el('li', 'picker-broad', t(lang, 'region.panel.broad')));
  }
  paintActive(listItems());
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

function pick(id, place) {
  setChosenPlace(place ? { name: place.name, region: id } : null);
  const chosen = getChosenPlace();
  const remember = panel.querySelector('[data-role="picker-remember"]');
  const persist = remember.getAttribute('aria-checked') === 'true';
  closePanel(false);
  document.dispatchEvent(new CustomEvent('ci:regionchange', {
    detail: { id, persist, place: chosen?.name ?? null },
  }));
  // renderApp уже перестроил секцию: возвращаем фокус на новую кнопку.
  document.querySelector('[data-role="region-change"], [data-role="region-cta"]')?.focus();
}

function openPanel(state, trigger) {
  const host = document.querySelector('[data-role="region-picker"]');
  if (!host) return;
  if (!panel) buildPanel(host, state);
  lastTrigger = trigger ?? null;
  host.hidden = false;
  panelOpen = true;
  setTriggersExpanded(true);
  renderChips(state);
  ensureCatalog();
  // Полный список городов не показываем до ввода: фокус в поле, список скрыт.
  const list = panel.querySelector('[data-role="picker-list"]');
  list.hidden = true;
  const input = panel.querySelector('[data-role="picker-input"]');
  input.setAttribute('aria-expanded', 'false');
  input.focus();
}

function closePanel(refocus) {
  if (!panel) return;
  panel.parentElement.hidden = true;
  panelOpen = false;
  setTriggersExpanded(false);
  if (refocus) {
    const target = lastTrigger && lastTrigger.isConnected
      ? lastTrigger
      : document.querySelector('[data-role="region-change"], [data-role="region-cta"]');
    target?.focus();
  }
}

function setTriggersExpanded(v) {
  document.querySelectorAll('[data-role="region-change"], [data-role="region-cta"]')
    .forEach((b) => b.setAttribute('aria-expanded', String(v)));
}

// Синхронизация открытой панели после renderAll: текст ввода не трогаем.
function syncPanel(state) {
  renderChips(state);
  const input = panel.querySelector('[data-role="picker-input"]');
  const list = panel.querySelector('[data-role="picker-list"]');
  if (!list.hidden && input.value.trim()) renderList();
}

// Toast согласия на определение региона (Истории 40–41, R49–R51): один раз за
// сессию, только когда ответа ещё нет и пользователь не выбрал регион вручную.
let consentToastShown = false;

function maybeShowConsentToast(state) {
  if (consentToastShown) return;
  if (region.consent.status().status !== null) return;
  if (region.current()) return; // ручной выбор сильнее согласия — не мешаем
  const host = document.querySelector('#regions');
  if (!host) return;
  consentToastShown = true;
  const lang = state.lang;
  const close = (node) => node.remove();
  const toast = createToast({
    text: t(lang, 'region.toast.text'),
    actions: [
      {
        label: t(lang, 'region.toast.change'),
        onClick: () => {
          close(toast);
          openPanel(current, document.querySelector('[data-role="region-cta"]'));
        },
      },
      {
        label: t(lang, 'region.toast.accept'),
        className: 'toast-btn toast-btn--primary',
        onClick: () => {
          region.consent.grant();
          close(toast);
          document.dispatchEvent(new CustomEvent('ci:consent'));
        },
      },
    ],
    dismiss: {
      label: t(lang, 'region.toast.dismiss'),
      onClick: () => { region.consent.dismiss(); close(toast); },
    },
  });
  host.appendChild(toast);
}

// Блок выбора региона над списком: CTA (региона нет) или карточка личного
// региона (есть в наборе недели) с кнопкой «изменить».
function buildChooseBlock(lang, state) {
  const wrap = el('div', 'region-choose');
  wrap.dataset.role = 'region-choose';
  const view = personalChooseView(state);
  if (view.mode === 'cta') {
    const cta = el('button', 'cta-btn', t(lang, 'region.cta'));
    cta.type = 'button';
    cta.dataset.role = 'region-cta';
    cta.setAttribute('aria-expanded', 'false');
    cta.setAttribute('aria-controls', 'region-picker');
    cta.addEventListener('click', (e) => openPanel(current, e.currentTarget));
    const hint = el('p', 'region-empty-hint', t(lang, 'region.empty.hint'));
    hint.dataset.role = 'region-empty-hint';
    wrap.append(cta, hint);
    return wrap;
  }

  const chosen = getChosenPlace();
  const card = el('div', 'region-card');
  card.dataset.role = 'region-card';
  card.append(el('div', 'region-overline', t(lang, 'region.yours')));
  const line = el('div', 'region-line');
  const city = el('span', 'region-city', displayedPlace(view.reg, chosen, lang));
  city.dataset.role = 'region-city';
  const nameWrap = el('span', 'region-name');
  nameWrap.append(document.createTextNode('· '));
  const nameEl = el('span', '', view.reg.name[lang]);
  nameEl.dataset.role = 'region-name';
  nameWrap.append(nameEl);
  const change = el('button', 'link-btn', t(lang, 'region.change'));
  change.type = 'button';
  change.dataset.role = 'region-change';
  change.setAttribute('aria-expanded', 'false');
  change.setAttribute('aria-controls', 'region-picker');
  change.addEventListener('click', (e) => openPanel(current, e.currentTarget));
  line.append(city, nameWrap, change);
  card.append(line);

  const rdata = view.data;
  if (rdata && typeof rdata.index === 'number') {
    const stats = el('div', 'region-stats');
    stats.dataset.role = 'region-stats';
    const idx = el('span', 'region-index', String(rdata.index));
    idx.dataset.role = 'region-index';
    stats.append(idx);
    stats.append(el('span', 'index-caption', t(lang, 'hero.index.of')));
    stats.append(el('span', 'status', statusLabel(lang, rdata.index, true)));
    if (isBackgroundRegion(rdata)) {
      stats.append(el('span', 'region-background', t(lang, 'region.background')));
    } else {
      const d = deltaSpan(lang, rdata.delta);
      d.dataset.role = 'region-delta';
      d.append(el('span', 'region-delta-week', ` ${t(lang, 'hero.week.change')}`));
      stats.append(d);
    }
    card.append(stats);
    card.style.setProperty('--region-tone', `var(${risk.tone(risk.status(rdata.index))})`);
  } else {
    card.append(el('p', 'region-unavailable', t(lang, 'region.unavailable')));
    card.style.setProperty('--region-tone', 'var(--text-muted)');
  }
  if (chosen) card.append(el('p', 'region-note', t(lang, 'region.note')));
  wrap.append(card);
  return wrap;
}

function afterRender(state) {
  if (panel && panelOpen) syncPanel(state);
  maybeShowConsentToast(state);
}

export function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="regions"]');
  if (!host) return;
  current = appState;
  const { lang, snapshot } = appState;
  const personal = appState.region;
  host.replaceChildren();

  const choose = buildChooseBlock(lang, appState);
  if (choose) host.append(choose);

  const rows = rankedRegions(snapshot);
  if (!rows.length) {
    host.append(el('p', 'region-unavailable', t(lang, 'region.unavailable')));
    afterRender(appState);
    return;
  }
  // Место в строгом порядке по индексу — номер строки не зависит от
  // перестановки личного региона (он остаётся на своей позиции по индексу).
  const rankOf = new Map(rows.map((r, i) => [r.id, i + 1]));
  const lookup = quoteLookup(snapshot);

  const list = el('ol', 'regions-list');
  orderedForDisplay(rows, personal).forEach((row) => {
    const li = el('li', 'region-row');
    if (row.id === personal) {
      li.classList.add('is-personal');
      // ADR 0028/0069: личный регион пиннится вверху — первой строкой в DOM,
      // а на узких экранах ещё и CSS-порядком (класс-модификатор). Бейдж
      // «ваш регион» остаётся отдельным сигналом, порядок — не единственный.
      li.classList.add('region-row--pinned');
    }

    // Строка-раскрывалка: №, регион, индекс, Δ со знаком и цветом; личный регион — текстовым бейджем.
    const head = el('button', 'region-row-head');
    head.type = 'button';
    head.setAttribute('aria-expanded', 'false');
    const detailId = `region-detail-${row.id}`;
    head.setAttribute('aria-controls', detailId);
    head.append(el('span', 'region-rank', String(rankOf.get(row.id) ?? '')));
    head.append(el('span', 'region-name', region.get(row.id)?.name[lang] ?? row.id));
    if (row.id === personal) {
      // Бейдж текстом + aria — пометка не единственным полаганием на цвет (§12).
      head.append(el('span', 'region-yours', t(lang, 'regions.yours')));
      const bg = isBackgroundRegion(row);
      const signalsAria = needsSignalsNote(row) ? `, ${t(lang, 'region.signals.low')}` : '';
      const place = region.get(row.id)?.name[lang] ?? row.id;
      if (bg) {
        head.setAttribute('aria-label',
          `${place}, ${formatIndex(row.index)} ${t(lang, 'hero.index.of')}, ${t(lang, 'region.background')}, ${t(lang, 'regions.yours')}${signalsAria}`);
      } else {
        head.setAttribute('aria-label',
          `${place}, ${formatIndex(row.index)} ${t(lang, 'hero.index.of')}, ${formatDelta(row.delta)}, ${t(lang, 'regions.yours')}${signalsAria}`);
      }
    }
    const indexText = formatIndex(row.index);
    if (indexText) {
      head.append(el('span', 'region-row-index', `${indexText} ${t(lang, 'hero.index.of')}`));
    }
    head.append(isBackgroundRegion(row) ? backgroundNote(lang) : deltaSpan(lang, row.delta));
    if (needsSignalsNote(row)) head.append(signalsNote(lang));

    const detail = buildDetail(lang, row, snapshot.regions[row.id], row.id === personal, lookup);
    detail.id = detailId;
    detail.hidden = true;

    head.addEventListener('click', () => {
      const open = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', String(!open));
      detail.hidden = open;
      head.classList.toggle('is-open', !open);
    });

    li.append(head, detail);
    list.append(li);
  });
  host.append(list);

  // Страновой под-блок (R08i): только при наличии блока countries в снапшоте;
  // без него — секция прежняя.
  const countries = countryRows(snapshot);
  if (countries) host.append(buildCountryBlock(lang, countries));
  afterRender(appState);
}
