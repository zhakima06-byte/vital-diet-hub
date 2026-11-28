import { test } from "node:test";
import assert from "node:assert/strict";
import { diabeticWeek, diabeticRecipes, findDiabeticRecipe, recipeNutrition, dayNutrition, equivalentRecipes } from "./diabeticMenus";
import { getFood } from "./foods";

test("7 distinct days each have breakfast, lunch, optional snack and dinner", () => {
  assert.equal(diabeticWeek.length, 7);
  for (const day of diabeticWeek) assert.deepEqual(day.map((id) => findDiabeticRecipe(id).key), ["petit-dejeuner", "dejeuner", "collation", "diner"]);
  assert.equal(new Set(diabeticWeek.flat()).size, 28);
  assert.equal(new Set(diabeticRecipes.map((r) => r.name)).size, 28);
});
test("all 28 meals have weighed existing ingredients and real preparation steps", () => {
  assert.equal(diabeticRecipes.length, 28);
  for (const r of diabeticRecipes) {
    assert.ok(r.ingredients.length >= 2);
    assert.ok(r.steps.length >= 2);
    assert.ok(r.minutes > 0);
    for (const i of r.ingredients) { assert.ok(getFood(i.foodId)); assert.ok(i.grams > 0); }
  }
});
test("150 g apple and 15 g almonds total 161.4 kcal, 19.2 g carbs, 3.6 g protein and 7.8 g fat", () => {
  const t = recipeNutrition(findDiabeticRecipe("col-1"));
  assert.ok(Math.abs(t.kcal - 161.4) < 0.00001);
  assert.ok(Math.abs(t.glucides - 19.2) < 0.00001);
  assert.ok(Math.abs(t.proteines - 3.6) < 0.00001);
  assert.ok(Math.abs(t.lipides - 7.8) < 0.00001);
});
test("calories use shared 4/4/9 totals for every meal", () => {
  for (const r of diabeticRecipes) {
    const t = recipeNutrition(r);
    assert.ok(Math.abs(t.kcal - (t.proteines * 4 + t.glucides * 4 + t.lipides * 9)) < 0.000001);
  }
});
test("every initial meal has at least one same-slot alternative within 20 percent kcal and 10 g carbs", () => {
  for (const r of diabeticRecipes) {
    const candidates = equivalentRecipes(r.id); assert.ok(candidates.length > 0);
    const t = recipeNutrition(r);
    for (const a of candidates) {
      assert.equal(a.key, r.key);
      const v = recipeNutrition(a);
      assert.ok(Math.abs(v.kcal - t.kcal) <= 0.20 * t.kcal);
      assert.ok(Math.abs(v.glucides - t.glucides) <= 10);
    }
  }
  assert.ok(!equivalentRecipes("col-1").some((r) => r.id === "col-2"));
});
test("snack can be omitted, subtracting exactly its nutrients", () => {
  const day = diabeticWeek[0]; assert.ok(day);
  const total = dayNutrition(day, 0);
  const reduced = dayNutrition(day.filter((id) => findDiabeticRecipe(id).key !== "collation"), 0);
  assert.ok(Math.abs(total.kcal - reduced.kcal - 161.4) < 0.00001);
  assert.ok(Math.abs(total.glucides - reduced.glucides - 19.2) < 0.00001);
});
test("replacement changes the displayed program totals without mutating the original week", () => {
  const first = diabeticWeek[0]; assert.ok(first);
  const total = dayNutrition(first, 0);
  const changed = first.map((id) => id === "dej-1" ? "dej-4" : id);
  const newTotal = dayNutrition(changed, 0);
  const delta = recipeNutrition(findDiabeticRecipe("dej-4")).kcal - recipeNutrition(findDiabeticRecipe("dej-1")).kcal;
  assert.ok(Math.abs(newTotal.kcal - total.kcal - delta) < 0.00001);
  assert.equal(diabeticWeek[0]?.[1], "dej-1");
});
