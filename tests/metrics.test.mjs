import test from 'node:test';
import assert from 'node:assert/strict';
import { calorieProgress, portion, sumNutrients } from '../src/features/nutrition/metrics.ts';
import { istanbulDay, offsetDay } from '../src/database/calendar.ts';

test('scales a label and adds meals without rounding intermediate values', () => {
  const label = { kcal: 120, protein: 4, carbs: 10, fat: 3 };
  assert.deepEqual(sumNutrients([portion(label, 75), portion(label, 50)]),
    { kcal: 150, protein: 5, carbs: 12.5, fat: 3.75 });
  assert.throws(() => portion(label, 0), RangeError);
});

test('handles no goal, an exact goal and an exceeded goal', () => {
  assert.deepEqual(calorieProgress(400, null), { fraction: 0, remaining: null, over: 0 });
  assert.equal(calorieProgress(800, 1600).fraction, 0.5);
  assert.deepEqual(calorieProgress(1600, 1600), { fraction: 1, remaining: 0, over: 0 });
  assert.deepEqual(calorieProgress(1650, 1600), { fraction: 1, remaining: 0, over: 50 });
});

test('uses Istanbul midnight and offsets across year boundaries', () => {
  assert.equal(istanbulDay(new Date('2026-12-31T21:01:00Z')), '2027-01-01');
  assert.equal(offsetDay('2027-01-01', -1), '2026-12-31');
});
