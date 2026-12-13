import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

import { validateCriterionBasis } from '../calc/calc.js';
import { PARAMS } from '../calc/params.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const FROM = PARAMS.criterionBasisFrom;
const LONG = 'Основание: источник недели подтверждает уровень критерия.';

const src = (url = 'https://example.com/a') => ({ url, date: FROM, cluster: 'A-mainstream', type: 'secondary' });
const input = (week, criteria) => ({ week, criteria });

test('week раньше criterionBasisFrom — проверка не применяется', () => {
  const i = input('2026-12-06', { 'D1.1': { covered: true, value: 0.5, sources: [src()] } });
  assert.deepEqual(validateCriterionBasis(i, PARAMS), []);
});

test('покрытый критерий без basis — ошибка с порога', () => {
  const i = input(FROM, { 'D1.1': { covered: true, value: 0.5, sources: [src()] } });
  const errors = validateCriterionBasis(i, PARAMS);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /basis обязателен/);
});

test('basis короче 20 символов — ошибка', () => {
  const i = input(FROM, {
    'D1.1': { covered: true, value: 0.5, basis: 'коротко', basis_sources: ['https://example.com/a'], sources: [src()] },
  });
  assert.equal(validateCriterionBasis(i, PARAMS).length, 1);
});

test('basis без basis_sources — ошибка', () => {
  const i = input(FROM, {
    'D1.1': { covered: true, value: 0.5, basis: LONG, sources: [src()] },
  });
  const errors = validateCriterionBasis(i, PARAMS);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /basis_sources обязателен/);
});

test('basis_sources вне sources критерия — ошибка', () => {
  const i = input(FROM, {
    'D1.1': { covered: true, value: 0.5, basis: LONG, basis_sources: ['https://other.example/x'], sources: [src()] },
  });
  const errors = validateCriterionBasis(i, PARAMS);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /вне sources/);
});

test('валидные basis + basis_sources — проходит', () => {
  const i = input(FROM, {
    'D1.1': { covered: true, value: 0.5, basis: LONG, basis_sources: ['https://example.com/a'], sources: [src()] },
  });
  assert.deepEqual(validateCriterionBasis(i, PARAMS), []);
});

test('реальный вход 2026-12-13 несёт basis у всех покрытых критериев', () => {
  const input2026 = JSON.parse(readFileSync(path.join(ROOT, 'calc/input/2026-12-13.json'), 'utf8'));
  assert.deepEqual(validateCriterionBasis(input2026, PARAMS), []);
  const covered = Object.values(input2026.criteria).filter((c) => c.covered === true);
  assert.ok(covered.length >= 40);
  for (const c of covered) assert.ok(typeof c.basis === 'string' && c.basis.length >= 20);
});
