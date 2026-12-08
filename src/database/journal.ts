import type { SQLiteDatabase } from 'expo-sqlite';
import type { Nutrients } from '../features/nutrition/metrics';

export type Meal = Nutrients & { id: number; name: string; grams: number };
export type ActivityKind = 'water' | 'weight';
export type Activity = { id: number; kind: ActivityKind; amount: number };
export type Preferences = { target: number | null; theme: 'light' | 'dark' | 'system' };

export async function initializeJournal(db: SQLiteDatabase) {
  await db.execAsync('PRAGMA journal_mode = WAL');
  const version = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  if (version?.user_version === 1) return;
  if (version?.user_version !== 0) throw new Error('Desteklenmeyen günlük sürümü');
  await db.withExclusiveTransactionAsync(async (tx) => {
    await tx.execAsync(`
      CREATE TABLE meals (
        id INTEGER PRIMARY KEY, day TEXT NOT NULL, name TEXT NOT NULL,
        grams REAL NOT NULL CHECK (grams > 0),
        kcal REAL NOT NULL CHECK (kcal >= 0), protein REAL NOT NULL CHECK (protein >= 0),
        carbs REAL NOT NULL CHECK (carbs >= 0), fat REAL NOT NULL CHECK (fat >= 0)
      );
      CREATE INDEX meals_day ON meals(day);
      CREATE TABLE activity (
        id INTEGER PRIMARY KEY, day TEXT NOT NULL,
        kind TEXT NOT NULL CHECK (kind IN ('water','weight')),
        amount REAL NOT NULL CHECK (amount > 0)
      );
      CREATE INDEX activity_day ON activity(day);
      CREATE TABLE preferences (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        target REAL CHECK (target > 0),
        theme TEXT NOT NULL CHECK (theme IN ('light','dark','system'))
      );
      INSERT INTO preferences VALUES (1, NULL, 'system');
      PRAGMA user_version = 1;
    `);
  });
}

export function getMeals(db: SQLiteDatabase, day: string) {
  return db.getAllAsync<Meal>('SELECT * FROM meals WHERE day = ? ORDER BY id DESC', day);
}

export function addMeal(db: SQLiteDatabase, day: string, meal: Omit<Meal, 'id'>) {
  return db.runAsync(
    'INSERT INTO meals (day,name,grams,kcal,protein,carbs,fat) VALUES (?,?,?,?,?,?,?)',
    day, meal.name, meal.grams, meal.kcal, meal.protein, meal.carbs, meal.fat,
  );
}

export function getActivity(db: SQLiteDatabase, day: string) {
  return db.getAllAsync<Activity>('SELECT * FROM activity WHERE day = ? ORDER BY id DESC', day);
}

export function getPreferences(db: SQLiteDatabase) {
  return db.getFirstAsync<Preferences>('SELECT target, theme FROM preferences WHERE id = 1');
}
