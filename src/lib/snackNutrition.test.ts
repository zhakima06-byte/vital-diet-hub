import { test } from "node:test";
import assert from "node:assert/strict";
import { snacks, getSnack } from "@/data/collations";
import { snackIngredients } from "@/data/snackIngredients";
import { snackImages } from "@/data/snackImages";
import { itemTotaux } from "@/lib/menuGenerator";
import { evaluateProfile, matchesSnackLimits, nutritionPerPortion, scaleGrams, substituteSnack } from "@/lib/snackNutrition";

function recipe(id: string) { const r = getSnack(id); assert.ok(r); return r; }
test("40 collations : dix dans chacune des quatre catégories", () => {
  assert.equal(snacks.length, 40);
  assert.equal(new Set(snacks.map(s => s.id)).size, 40);
  for (const c of ["sucrees", "salees", "sportives", "equilibrees"]) assert.equal(snacks.filter(s => s.category === c).length, 10);
});
test("chaque recette dispose d’une photo distincte", () => {
  const photos = snacks.map(r => snackImages[r.id]);
  assert.ok(photos.every(p => typeof p === "string" && p.length > 0));
  assert.equal(new Set(photos).size, 40);
});
test("calcul par portion à partir des grammes USDA réels", () => {
  const n = nutritionPerPortion(recipe("yaourt-fruits-rouges"));
  assert.equal(n.proteines, 6.5625 + 0.335 + 0.6);
  assert.equal(n.sodium, 88.5);
});
test("énergie et nutriments réutilisent le moteur partagé", () => {
  const i = snackIngredients["amande"]; assert.ok(i);
  const n = nutritionPerPortion({ ...recipe("fruits-amandes"), portions: 1, ingredients: [{ ingredientId: "amande", grammes: 15 }] });
  assert.deepEqual(n, itemTotaux("amande", 15, i.per100g));
  assert.equal(itemTotaux("banane", 100).kcal, 1.1 * 4 + 20 * 4 + 0.3 * 9);
});
test("ingrédient sans référence : aucun total incomplet présenté comme complet", () => {
  const r = recipe("fromage-blanc-fruits");
  assert.equal(nutritionPerPortion(r).kcal, null);
  assert.equal(evaluateProfile(r, "diabete").status, "indisponible");
});
test("profils alimentaires vérifiés sur les ingrédients", () => {
  assert.equal(evaluateProfile(recipe("tartine-thon-crudites"), "vegetarien").status, "adapter");
  assert.equal(evaluateProfile(recipe("smoothie-fraise-yaourt"), "sans-lactose").status, "adapter");
  assert.equal(evaluateProfile(recipe("salade-fruits"), "sans-lactose").status, "repere");
});
test("aucune pathologie n’est approuvée automatiquement", () => {
  for (const r of snacks) for (const p of ["diabete", "hypertension", "mrc", "goutte"] as const) assert.notEqual(evaluateProfile(r, p).status, "repere");
});
test("limites rénales saisies et données manquantes", () => {
  const r = recipe("fruits-amandes"), n = nutritionPerPortion(r);
  assert.ok(n.potassium !== null);
  assert.equal(matchesSnackLimits(r, { potassium: n.potassium }), true);
  assert.equal(matchesSnackLimits(r, { potassium: n.potassium - 1 }), false);
  assert.equal(matchesSnackLimits(recipe("fromage-blanc-fruits"), { potassium: 1000 }), false);
});
test("substitution : quantités préservées, calculs actualisés, source inconnue refusée", () => {
  const r = recipe("fromage-blanc-fruits");
  const changed = substituteSnack(r, { 0: "yaourt" });
  assert.equal(changed.ingredients[0]?.grammes, 125);
  assert.ok(nutritionPerPortion(changed).kcal !== null);
  assert.equal(substituteSnack(r, { 0: "inconnu" }).ingredients[0]?.ingredientId, "fromage-blanc");
});
test("recalcul du nombre de portions", () => { assert.equal(scaleGrams(40, 2, 3), 60); });