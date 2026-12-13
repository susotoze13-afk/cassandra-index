import { test } from 'node:test';
import assert from 'node:assert/strict';

import { flashDelta } from '../calc/calc.js';
import { PARAMS } from '../calc/params.js';

const FROM = PARAMS.flashDeltaFrom;
const input = (week, events) => ({ week, criteria: { 'D1.4': { covered: true, events } } });
const details = [{ criterion: 'D1.4' }];

test('до flashDeltaFrom — поведение прежнее (любой severity 2.0)', () => {
  assert.equal(flashDelta(details, input('2026-12-06', [2]), input('2026-11-29', [2]), '2026-12-06', PARAMS).length, 1);
});

test('с flashDeltaFrom повтор тех же events не даёт алерта', () => {
  const out = flashDelta(details, input(FROM, [2, 2, 1, 1]), input('2026-12-06', [2, 2, 1, 1]), FROM, PARAMS);
  assert.deepEqual(out, []);
});

test('с flashDeltaFrom рост events даёт алерт', () => {
  const out = flashDelta(details, input(FROM, [2, 2, 2, 1]), input('2026-12-06', [2, 2, 1, 1]), FROM, PARAMS);
  assert.equal(out.length, 1);
  assert.equal(out[0].criterion, 'D1.4');
});

test('первая неделя без предыдущего входа — алерт сохраняется', () => {
  const out = flashDelta(details, input(FROM, [2]), null, FROM, PARAMS);
  assert.equal(out.length, 1);
});

test('реальный вход 2026-12-13: D1.4 не менялся к 2026-12-06 — алерта нет', async () => {
  const { readFileSync } = await import('node:fs');
  const path = await import('node:path');
  const root = path.resolve(import.meta.dirname, '..');
  const cur = JSON.parse(readFileSync(path.join(root, 'calc/input/2026-12-13.json'), 'utf8'));
  const prev = JSON.parse(readFileSync(path.join(root, 'calc/input/2026-12-06.json'), 'utf8'));
  assert.deepEqual(
    flashDelta([{ criterion: 'D1.4' }], cur, prev, '2026-12-13', PARAMS),
    [],
  );
});
