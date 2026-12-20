// Секция hero (js/render.js регистрирует render как 'hero'): моушен-блок
// (видео + постер, js/sections/hero-media.js) и чистые функции, которые
// тестируются без DOM (tests/hero.test.js).
// Статичная вёрстка hero (заголовок, карточки, выбор региона) убрана по слову
// пользователя: hero — только анимированный макет.

import { initHeroMedia } from './hero-media.js';
import { maybeShowBanner } from '../analytics.js';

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

// Рендер секции: запускает видео hero (идемпотентно, с учётом prefers-reduced-motion)
// и баннер согласия на аналитику. Живых элементов старого статичного hero больше
// нет — секция состоит из моушен-блока, подписи, действий и дисклеймера.
export function render(appState) {
  if (typeof document === 'undefined') return;
  const root = document.querySelector('#overview');
  if (!root) return;
  initHeroMedia(root);
  maybeShowBanner({ lang: appState?.lang ?? 'ru', regionAnswered: true });
}
