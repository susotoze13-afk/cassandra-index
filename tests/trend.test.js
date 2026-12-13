import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  signedDelta,
  arrowOf,
  directionOf,
  pointAriaLabel,
  tooltipDate,
  summaryText,
  summaryTextV2,
  selectMethodology,
  clampX,
  trendSegments,
  axisLabels,
} from '../js/sections/trend.js';
import { loadSnapshotPart } from '../calc/calc.js';

// §4.4 / История 13 — подпись «текущее / неделю назад / направление»: Δ со знаком.
test('signedDelta: +6 / -3 / 0', () => {
  assert.equal(signedDelta(6), '+6');
  assert.equal(signedDelta(-3), '-3');
  assert.equal(signedDelta(0), '0');
});

// Направление — стрелкой и словом: значения не только цветом (R24).
test('arrowOf и directionOf по знаку дельты', () => {
  assert.equal(arrowOf(6), '↑');
  assert.equal(arrowOf(-3), '↓');
  assert.equal(arrowOf(0), '→');
  assert.equal(directionOf(6), 'up');
  assert.equal(directionOf(-3), 'down');
  assert.equal(directionOf(0), 'flat');
});

// R63: aria-label точки — «Дата: X, Индекс: Y, Состояние: Z» на языке интерфейса.
// Состояние — по шкале risk (72 → very → «очень опасно»).
test('pointAriaLabel: «Дата / Индекс / Состояние» RU (R63)', () => {
  const p = { date: '2026-09-13', value: 72 };
  assert.equal(pointAriaLabel('ru', p), 'Дата: 13 сентября 2026, Индекс: 72, Состояние: очень опасно');
});

// Неопубликованная неделя (value:null, таск 05): индекс подписан словами,
// состояние не выдумывается.
test('pointAriaLabel: value:null — «не опубликовано», без состояния', () => {
  const p = { date: '2026-09-13', value: null, methodology: '2.0' };
  const ru = pointAriaLabel('ru', p);
  assert.match(ru, /Дата: 13 сентября 2026/);
  assert.match(ru, /Индекс: не опубликовано/);
});

// Tooltip точки: дата — длинным локальным форматом, совпадающим с aria-label
// точки (История 13 / R36: «13 сентября 2026», не короткий «13.09»).
test('tooltipDate: длинный локальный формат, как в aria-label точки', () => {
  const p = { date: '2026-09-13', value: 72 };
  assert.equal(tooltipDate('ru', p), '13 сентября 2026');
  assert.ok(pointAriaLabel('ru', p).includes(tooltipDate('ru', p)));
});


// Короткий нарративный summary: Δ за неделю и за всё окно, слово «пункт» со склонением.
// Ожидаемые строки разобраны вручную из образца ниже (первый 56, предпоследний 71, последний 72).
test('summaryText: RU с плюрализацией 1/2–4/5+', () => {
  const points = [
    { date: '2026-06-28', value: 56 },
    { date: '2026-09-06', value: 71 },
    { date: '2026-09-13', value: 72 },
  ];
  assert.equal(
    summaryText('ru', points),
    'За неделю индекс изменился на +1 пункт; за 12 недель — на +16 пунктов.'
  );
});

test('summaryText: падение и граничные случаи', () => {
  // падение: отрицательные дельты со знаком «-»
  const falling = [
    { date: '2026-06-28', value: 72 },
    { date: '2026-09-06', value: 69 },
    { date: '2026-09-13', value: 66 },
  ];
  assert.equal(
    summaryText('ru', falling),
    'За неделю индекс изменился на -3 пункта; за 12 недель — на -6 пунктов.'
  );
  // <2 точек — summary невозможен, пустая строка без исключений
  assert.equal(summaryText('ru', [{ date: '2026-09-13', value: 72 }]), '');
  assert.equal(summaryText('ru', []), '');
});

// Tooltip не выходит за контейнер по X (История 13): позиция зажата с обеих сторон.
test('clampX: зажимает позицию tooltip внутри контейнера', () => {
  assert.equal(clampX(-20, 80, 320), 0);
  assert.equal(clampX(300, 80, 320), 240);
  assert.equal(clampX(120, 80, 320), 120);
  // tooltip шире контейнера — прижимаем к левому краю
  assert.equal(clampX(50, 400, 320), 0);
});

// R28: разрыв серии при смене версии методологии между соседними точками.
// Формат данных точек — контракт таска 05: {date, value|null, methodology?}.
test('trendSegments: смена methodology между точками → два сегмента и одна метка разрыва', () => {
  const points = [
    { date: '2026-08-16', value: 66, methodology: '1.0' },
    { date: '2026-08-23', value: 67, methodology: '1.0' },
    { date: '2026-08-30', value: 64, methodology: '2.0' },
    { date: '2026-09-06', value: 62, methodology: '2.0' },
  ];
  const { segments, breaks } = trendSegments(points);
  assert.equal(segments.length, 2);
  assert.deepEqual(segments[0].map((p) => p.date), ['2026-08-16', '2026-08-23']);
  assert.deepEqual(segments[1].map((p) => p.date), ['2026-08-30', '2026-09-06']);
  assert.equal(breaks.length, 1);
  assert.equal(breaks[0].index, 2);
  assert.equal(breaks[0].reason, 'methodology');
  assert.equal(breaks[0].from, '1.0');
  assert.equal(breaks[0].to, '2.0');
});

// Неделя не опубликована (value:null, таск 05): серия рвётся, null-точки
// не попадают ни в один сегмент линии.
test('trendSegments: value:null рвёт серию даже без смены методологии', () => {
  const points = [
    { date: '2026-08-16', value: 66 },
    { date: '2026-08-23', value: 67 },
    { date: '2026-08-30', value: null, methodology: '2.0' },
    { date: '2026-09-06', value: null, methodology: '2.0' },
  ];
  const { segments, breaks } = trendSegments(points);
  assert.equal(segments.length, 1);
  assert.deepEqual(segments[0].map((p) => p.date), ['2026-08-16', '2026-08-23']);
  assert.equal(breaks.length, 1);
  assert.equal(breaks[0].reason, 'unpublished');
  assert.equal(breaks[0].index, 2);
});

// Без переломов — один сегмент, без меток (ручные демо-недели 08-02…08-23).
test('trendSegments: однородный ряд — один сегмент без разрывов', () => {
  const points = Array.from({ length: 12 }, (_, i) => ({
    date: `2026-0${Math.floor(i / 4) + 6}-${String(22 + (i % 4) * 7).padStart(2, '0')}`,
    value: 50 + i,
  }));
  const { segments, breaks } = trendSegments(points);
  assert.equal(segments.length, 1);
  assert.equal(segments[0].length, 12);
  assert.deepEqual(breaks, []);
});

// Тренд показывает только точки текущей версии методологии (по умолчанию 4.0,
// ADR 0069): точки старых версий отсекаются на входе секции (несопоставимы).
test('selectMethodology: по умолчанию только точки версии 4.0, без v1/v2/3.0 и без methodology', () => {
  const points = [
    { date: '2026-07-12', value: 59 },
    { date: '2026-08-23', value: 67, methodology: '1.0' },
    { date: '2026-08-30', value: 51, methodology: '2.0' },
    { date: '2026-09-06', value: 42, methodology: '3.0' },
    { date: '2026-09-13', value: 41, methodology: '4.0' },
    { date: '2026-09-20', value: null, methodology: '4.0' },
  ];
  assert.deepEqual(selectMethodology(points).map((p) => p.date), [
    '2026-09-13',
    '2026-09-20',
  ]);
  assert.deepEqual(selectMethodology(points, '3.0').map((p) => p.date), ['2026-09-06']);
  assert.deepEqual(selectMethodology(points, '2.0').map((p) => p.date), ['2026-08-30']);
  assert.deepEqual(selectMethodology(points, '1.0'), [{ date: '2026-08-23', value: 67, methodology: '1.0' }]);
  assert.deepEqual(selectMethodology([]), []);
});

test('summaryTextV2: Δ по неделям только методологии 4.0, версия — в подписи', () => {
  const points = [
    { date: '2026-07-12', value: 59 },
    { date: '2026-08-23', value: 67, methodology: '1.0' },
    { date: '2026-08-30', value: 51, methodology: '2.0' },
    { date: '2026-09-06', value: 42, methodology: '3.0' },
    { date: '2026-09-13', value: 41, methodology: '4.0' },
    { date: '2026-09-20', value: 32, methodology: '4.0' },
  ];
  // руками: недельное Δ = 32−41 = −9; Δ окна = 32−41 = −9 по 2 оценённым точкам
  const ru = summaryTextV2('ru', points);
  assert.match(ru, /За неделю индекс изменился на -9 пунктов/);
  assert.match(ru, /2 недели/);
  assert.match(ru, /методологии 4\.0/);
  assert.match(ru, /на -9 пунктов/);
});

// R16.1: после пересчёта цепочки под 4.0 ряд не исчезает — 10 точек 4.0,
// без разрыва методологии (точки демо-недель 1.0 отсекаются на входе).
test('диск: тренд 11-01 — 10 точек методологии 4.0 без разрыва', () => {
  const { trend } = loadSnapshotPart('2026-11-01', 'trend');
  const points = selectMethodology(trend);
  assert.equal(points.length, 10);
  assert.ok(points.every((p) => p.methodology === '4.0'));
  assert.ok(points.every((p) => typeof p.value === 'number'));
  const { segments, breaks } = trendSegments(points);
  assert.equal(segments.length, 1);
  assert.deepEqual(breaks, []);
  // подпись секции строится по тем же точкам и знает версию
  assert.match(summaryTextV2('ru', points), /методологии 4\.0/);
});

// R01: подписи горизонтальной оси — дата расчёта индекса каждой недели
// в читаемом формате «12 июл»; все подписи центрированы (иначе краевые
// пересекаются соседними при формате «ДД мон»).
test('axisLabels: прореженные подписи на длинном ряде, формат «12 июл», все якоря middle', () => {
  const dates = ['2026-07-12', '2026-07-19', '2026-07-26', '2026-08-02', '2026-08-09', '2026-08-16', '2026-08-23', '2026-08-30', '2026-09-06', '2026-09-13', '2026-09-20', '2026-09-27'];
  const points = dates.map((date, i) => ({ date, value: 40 + i }));
  const labels = axisLabels('ru', points);
  assert.ok(labels.length >= 5 && labels.length <= 7);
  assert.equal(labels[0].anchor, 'middle');
  assert.equal(labels[labels.length - 1].anchor, 'middle');
  assert.ok(labels.every((l) => l.anchor === 'middle'));
  assert.equal(labels[0].text, '12 июл');
  assert.equal(labels[labels.length - 1].text, '27 сент');
  // x монотонно растёт и не выходит за viewBox (0…640).
  for (let i = 1; i < labels.length; i += 1) assert.ok(labels[i].x > labels[i - 1].x);
  assert.ok(labels.every((l) => l.x >= 0 && l.x <= 640));
});

test('axisLabels: меньше двух точек — нет подписей; пустая дата — пустая подпись', () => {
  assert.deepEqual(axisLabels('ru', []), []);
  assert.deepEqual(axisLabels('ru', [{ date: '2026-09-13', value: 72 }]), []);
  const labels = axisLabels('ru', [{ date: '', value: null }, { date: '2026-09-20', value: 44 }]);
  assert.equal(labels[0].text, '');
  assert.equal(labels[1].text, '20 сент');
});

// R01.2: при 12 точках подписи не пересекаются и не выходят за viewBox (640×280).
test('axisLabels: прореженные подписи не пересекаются в системе координат графика', () => {
  const dates = ['2026-07-12', '2026-07-19', '2026-07-26', '2026-08-02', '2026-08-09', '2026-08-16', '2026-08-23', '2026-08-30', '2026-09-06', '2026-09-13', '2026-09-20', '2026-09-27'];
  const labels = axisLabels('ru', dates.map((date, i) => ({ date, value: 40 + i })));
  // Моноширинный 11px: «12 июл» — 6 знаков ≈ 6.6px/знак (верхняя граница —
  // «27 сент», 7 знаков).
  const w = (l) => l.text.length * 6.6;
  const box = (l) => [l.x - w(l) / 2, l.x + w(l) / 2];
  for (let i = 1; i < labels.length; i += 1) {
    const [l1, r1] = box(labels[i - 1]);
    const [l2] = box(labels[i]);
    assert.ok(r1 <= l2, `пересечение/слипание подписей ${i - 1} и ${i}: [${l1},${r1}] vs [${l2},...]`);
  }
  // Крайние подписи не вылезают за viewBox.
  const [l0, r0] = box(labels[0]);
  const [ln, rn] = box(labels[labels.length - 1]);
  assert.ok(l0 >= 0, 'левая подпись вылезает влево');
  assert.ok(rn <= 640, 'правая подпись вылезает вправо');
  // Крайние подписи центрированы по своим точкам (с запасом >= 1px).
  assert.ok(Math.abs(labels[0].x - (l0 + r0) / 2) <= 1);
  assert.ok(Math.abs(labels[labels.length - 1].x - (ln + rn) / 2) <= 1);
});

