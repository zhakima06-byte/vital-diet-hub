import { test } from "node:test";
import assert from "node:assert/strict";
import { snacks, getSnack } from "@/data/collations";
import { snackImages } from "@/data/snackImages";
import { evaluateProfile, nutritionPerPortion, scaleGrams } from "@/lib/snackNutrition";

test("40 collations, 10 par catégorie, chacune avec sa propre photo", () => {
  assert.equal(snacks.length, 40);
  for (const c of ["sucrees", "salees", "sportives", "equilibrees"]) assert.equal(snacks.filter((s) => s.category === c).length, 10);
  const photos = snacks.map((s) => snackImages[s.id]);
  assert.ok(photos.every(Boolean));
  assert.equal(new Set(photos).size, 40);
});

test("calcul par portion à partir des grammes USDA", () => {
  const n = nutritionPerPortion(getSnack("yaourt-fruits-rouges")!);
  // 125 g yaourt + 50 g fraise + 50 g framboise
  assert.equal(n.proteines!.toFixed(2), (6.5625 + 0.335 + 0.6).toFixed(2));
  assert.equal(Math.round(n.sodium!), 89);
});

test("ingrédient sans donnée : valeurs signalées indisponibles", () => {
  const n = nutritionPerPortion(getSnack("fromage-blanc-fruits")!);
  assert.equal(n.kcal, null);
  assert.equal(evaluateProfile(getSnack("fromage-blanc-fruits")!, "diabete").status, "indisponible");
});

test("profils : végétarien et sans lactose", () => {
  assert.equal(evaluateProfile(getSnack("tartine-thon-crudites")!, "vegetarien").status, "adapter");
  assert.equal(evaluateProfile(getSnack("smoothie-fraise-yaourt")!, "sans-lactose").status, "adapter");
  assert.equal(evaluateProfile(getSnack("salade-fruits")!, "sans-lactose").status, "repere");
});

test("recalcul des quantités selon les portions", () => {
  assert.equal(scaleGrams(40, 2, 3), 60);
});
