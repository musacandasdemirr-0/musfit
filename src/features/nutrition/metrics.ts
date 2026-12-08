export type Nutrients = { kcal: number; protein: number; carbs: number; fat: number };

export const emptyNutrients: Nutrients = { kcal: 0, protein: 0, carbs: 0, fat: 0 };

export function portion(per100g: Nutrients, grams: number): Nutrients {
  if (!Number.isFinite(grams) || grams <= 0) throw new RangeError('Geçersiz porsiyon');
  return {
    kcal: per100g.kcal * grams / 100,
    protein: per100g.protein * grams / 100,
    carbs: per100g.carbs * grams / 100,
    fat: per100g.fat * grams / 100,
  };
}

export function sumNutrients(entries: readonly Nutrients[]): Nutrients {
  return entries.reduce((sum, entry) => ({
    kcal: sum.kcal + entry.kcal,
    protein: sum.protein + entry.protein,
    carbs: sum.carbs + entry.carbs,
    fat: sum.fat + entry.fat,
  }), emptyNutrients);
}

export function calorieProgress(consumed: number, target: number | null) {
  if (target === null || !Number.isFinite(target) || target <= 0) {
    return { fraction: 0, remaining: null, over: 0 };
  }
  return {
    fraction: Math.min(1, Math.max(0, consumed / target)),
    remaining: Math.max(0, target - consumed),
    over: Math.max(0, consumed - target),
  };
}
