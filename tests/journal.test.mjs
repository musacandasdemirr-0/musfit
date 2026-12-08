import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { addMeal, getActivity, getMeals, getPreferences, initializeJournal } from '../src/database/journal.ts';

test('migrates SQLite and reads saved records by day', async () => {
  const sqlite = new DatabaseSync(':memory:');
  const database = {
    execAsync: async (sql) => sqlite.exec(sql),
    getFirstAsync: async (sql, ...params) => sqlite.prepare(sql).get(...params) ?? null,
    getAllAsync: async (sql, ...params) => sqlite.prepare(sql).all(...params),
    runAsync: async (sql, ...params) => sqlite.prepare(sql).run(...params),
    withExclusiveTransactionAsync: async (run) => {
      sqlite.exec('BEGIN EXCLUSIVE');
      try {
        await run(database);
        sqlite.exec('COMMIT');
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };

  try {
    await initializeJournal(database);
    await initializeJournal(database);
    const preferences = await getPreferences(database);
    assert.equal(preferences.target, null);
    assert.equal(preferences.theme, 'system');

    const day = '2026-12-08';
    const label = "Günün çorbası";
    await addMeal(database, day, { name: label, grams: 160, kcal: 144, protein: 6.4, carbs: 22, fat: 3 });
    const meals = await getMeals(database, day);
    assert.equal(meals.length, 1);
    assert.equal(meals[0].name, label);
    assert.equal(meals[0].kcal, 144);
    assert.deepEqual(await getMeals(database, '2026-12-07'), []);
    await assert.rejects(addMeal(database, day, {
      name: 'Geçersiz kayıt', grams: 0, kcal: 0, protein: 0, carbs: 0, fat: 0,
    }));
    await database.runAsync('INSERT INTO activity (day,kind,amount) VALUES (?,?,?)', day, 'water', 250);
    assert.equal((await getActivity(database, day))[0].amount, 250);
  } finally {
    sqlite.close();
  }
});
