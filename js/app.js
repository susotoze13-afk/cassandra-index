// app.js — оркестрация: регион, неделя (?week=), data-state, первый render.
// Скелет: собирает appState и дергает renderAll; глубокая обвязка событий — таск 02+.

import * as data from './data.js';
import * as region from './region.js';
import * as analytics from './analytics.js';
import { t } from './i18n.js';
import { renderAll, applyI18n } from './render.js';
import { applyDemo, initDemo } from './demo.js';
import { resolveLang, parseWeekParam, createToast } from './ui.js';

export { resolveLang };

export function resolveWeek() {
  try {
    return parseWeekParam(location.search);
  } catch {
    /* вне браузера */
  }
  return null;
}

// appState — единый контракт между app и render:
// { lang, region (id|null), detected (id|null), week (YYYY-MM-DD|null),
//   snapshot, dataState, unavailable:boolean, errors:string[] }
// Демо-подмена (A01): режим держится в памяти сессии и применяется к копии
// состояния через applyDemo — на данные файлов и продакшен-поток не влияет.
let demoMode = null;

function currentState() {
  return applyDemo(buildState(), demoMode);
}

export function buildState() {
  const lang = resolveLang();
  const tz = typeof Intl !== 'undefined'
    ? Intl.DateTimeFormat().resolvedOptions().timeZone
    : null;
  // tz-детект — только после согласия region_consent (R49–R51, opt-in для всех):
  // без granted регион не определяется и sessionStorage-детект не пишется.
  const detected = region.consent.status().status === 'granted' ? region.detect(tz) : null;
  const regionId = region.current() ?? detected;
  const weekKey = resolveWeek();
  const snapshot = data.week(weekKey ?? undefined);
  return {
    lang,
    region: regionId,
    detected,
    week: snapshot.date ?? data.latest(),
    snapshot,
    dataState: snapshot.dataState,
    unavailable: !!snapshot.unavailable,
    errors: snapshot.errors ?? [],
  };
}

export function renderApp(state) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = state.lang;
    document.title = t(state.lang, 'app.title');
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', t(state.lang, 'app.description'));
    applyI18n(document, state.lang);
  }
  return renderAll(state);
}

// aria-live: объявления скринридеру о смене региона/языка (R71).
function announce(lang, key, vars) {
  const live = document.querySelector('[data-role="a11y-live"]');
  if (live) live.textContent = t(lang, key, vars);
}

// ADR 0028: устаревшее/недоступное значение региона (напр. 'europe') при явном
// ручном выборе не выбирается; один раз за сессию — тост. Тихий авторежим
// (detect/current) сюда не попадает и сообщений не даёт.
let staleRegionToastShown = false;

function showStaleRegionToast(lang) {
  if (staleRegionToastShown) return;
  const host = document.querySelector('#overview');
  if (!host) return;
  staleRegionToastShown = true;
  const toast = createToast({
    text: t(lang, 'region.toast.stale'),
    dismiss: { label: t(lang, 'region.toast.dismiss'), onClick: () => toast.remove() },
  });
  host.appendChild(toast);
}

// URL ?week=: текущая неделя — без параметра, архивная — с ним (§8.6).
function navigateToWeek(week) {
  try {
    const url = new URL(location.href);
    if (week === data.latest()) {
      url.searchParams.delete('week');
    } else {
      url.searchParams.set('week', week);
    }
    history.pushState(null, '', url);
  } catch {
    /* вне браузера — состояние пересоберётся без URL */
  }
}

let navToggleInit = false;

function initNavToggle() {
  if (navToggleInit) return;
  const btn = document.querySelector('[data-role="nav-toggle"]');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  navToggleInit = true;
  document.documentElement.classList.add('js-nav');
  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    setOpen(!open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target && e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

export function init() {
  const state = buildState();
  if (typeof document !== 'undefined') {
    initNavToggle();
    // Демо-панель A01: ci:demo меняет только сессионный режим подмены.
    document.addEventListener('ci:demo', (e) => {
      demoMode = e.detail?.mode ?? null;
      renderApp(currentState());
    });
    initDemo(() => resolveLang());
    // Аналитика: счётчик грузится только при уже выданном согласии
    // (cassandra.analytics.consent); при отсутствии ответа — показывает баннер hero.js.
    analytics.maybeInit();
    // Выбор региона из панели hero: запоминание — только по явному «Запомнить» (R49.1).
    document.addEventListener('ci:regionchange', (e) => {
      const { id, persist, place } = e.detail ?? {};
      if (!id) return;
      // Устаревшее (вне текущей сетки) значение — забываем, один раз предупреждаем.
      if (!region.isCurrent(id)) {
        showStaleRegionToast(resolveLang());
        return;
      }
      region.choose(id, { persist: !!persist });
      const next = currentState();
      renderApp(next);
      const reg = region.get(id);
      const rdata = next.snapshot?.regions?.[id];
      // Место — ровно то, что отрисовано в карточке: город/столица страны из
      // поиска либо админцентр региона (чипы, геолокация, перезагрузка).
      announce(next.lang, 'a11y.region.changed', {
        city: place?.[next.lang] ?? reg.city[next.lang],
        region: reg.name[next.lang],
        index: rdata ? rdata.index : '—',
      });
    });
    // Согласие region_consent из toast hero: теперь можно детектить — перерендер.
    document.addEventListener('ci:consent', () => renderApp(currentState()));
    // Смена недели из секции истории: владелец состояния и URL — app.js.
    // pushState ?week= (latest — без параметра), затем полный перерендер.
    document.addEventListener('ci:weekchange', (e) => {
      const week = e.detail?.week;
      if (!week || !data.listWeeks().includes(week)) return;
      navigateToWeek(week);
      renderApp(currentState());
    });
    // Кнопки «назад/вперёд» после pushState: неделя уже в URL — пересобираем состояние.
    if (typeof window !== 'undefined') {
      window.addEventListener('popstate', () => renderApp(currentState()));
    }
  }
  renderApp(state);
  // «Model unavailable» / битый снапшот: состояние уже в данных (R63.1);
  // UI с кнопкой повтора — таск 06, здесь только событие.
  if (typeof document !== 'undefined') {
    document.dispatchEvent(new CustomEvent('ci:ready', { detail: state }));
  }
  return state;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
