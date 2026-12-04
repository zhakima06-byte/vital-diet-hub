import { snackIngredients } from "@/data/snackIngredients";
import type { SnackRecipe } from "@/data/collations";

export const snackNutrientKeys = ["kcal", "proteines", "glucides", "lipides", "fibres", "sodium", "potassium", "phosphore"] as const;
export type SnackNutrientKey = (typeof snackNutrientKeys)[number];
/** null = donnée indisponible pour au moins un ingrédient. */
export type SnackNutrition = Record<SnackNutrientKey, number | null>;
type Raw = Exclude<SnackNutrientKey, "kcal">;
const raw: Raw[] = ["proteines", "glucides", "lipides", "fibres", "sodium", "potassium", "phosphore"];

/** Valeurs pour une portion, calculées à partir des grammes exacts de la recette. Énergie : Atwater 4/4/9 comme le moteur des menus. */
export function nutritionPerPortion(r: SnackRecipe): SnackNutrition {
  const out = {} as SnackNutrition;
  for (const k of raw) {
    let sum = 0, ok = true;
    for (const i of r.ingredients) {
      const v = snackIngredients[i.ingredientId]?.per100g[k];
      if (typeof v !== "number") { ok = false; break; }
      sum += (v * i.grammes) / 100;
    }
    out[k] = ok ? sum / r.portions : null;
  }
  const { proteines: p, glucides: g, lipides: l } = out;
  out.kcal = p === null || g === null || l === null ? null : p * 4 + g * 4 + l * 9;
  return out;
}

export const missingIngredients = (r: SnackRecipe) =>
  r.ingredients.filter((i) => Object.keys(snackIngredients[i.ingredientId]?.per100g ?? {}).length === 0).map((i) => snackIngredients[i.ingredientId]?.nom ?? i.ingredientId);

export const scaleGrams = (grammes: number, from: number, to: number) => Math.round(((grammes * to) / from) * 10) / 10;
export const portionWeight = (r: SnackRecipe) => r.ingredients.reduce((s, i) => s + i.grammes, 0) / r.portions;

export type ProfileId = "general" | "diabete" | "hypertension" | "mrc" | "goutte" | "surpoids" | "sport" | "vegetarien" | "sans-lactose";
export type ProfileVerdict = { status: "repere" | "adapter" | "indisponible"; text: string };

export const profiles: { id: ProfileId; label: string; rule: string }[] = [
  { id: "general", label: "Population générale", rule: "Recette équilibrée à intégrer dans la journée." },
  { id: "diabete", label: "Diabète", rule: "Repère : ≤ 30 g de glucides et ≥ 3 g de fibres par portion." },
  { id: "hypertension", label: "Hypertension artérielle", rule: "Repère : ≤ 300 mg de sodium par portion." },
  { id: "mrc", label: "Maladie rénale chronique", rule: "Teneurs modérées : ≤ 250 mg de potassium et ≤ 150 mg de phosphore par portion — toujours à valider selon DFG, kaliémie et phosphatémie." },
  { id: "goutte", label: "Hyperuricémie et goutte", rule: "Repère : sans viande, poisson ni fruit de mer ; teneurs en purines non disponibles." },
  { id: "surpoids", label: "Surpoids et obésité", rule: "Repère : ≤ 200 kcal par portion." },
  { id: "sport", label: "Nutrition sportive", rule: "Repère : ≥ 10 g de protéines ou ≥ 30 g de glucides par portion." },
  { id: "vegetarien", label: "Alimentation végétarienne", rule: "Sans viande ni poisson." },
  { id: "sans-lactose", label: "Alimentation sans lactose", rule: "Sans lait, yaourt ni fromage dans la recette." },
];

const ingredientRecords = (r: SnackRecipe) => r.ingredients.map((i) => snackIngredients[i.ingredientId]);
const byValue = (v: number | null, ok: boolean, text: string): ProfileVerdict =>
  v === null ? { status: "indisponible", text: "Données nutritionnelles incomplètes : vérification impossible." } : ok ? { status: "repere", text } : { status: "adapter", text: "Ne respecte pas ce repère : portion ou recette à adapter." };

export function evaluateProfile(r: SnackRecipe, id: ProfileId): ProfileVerdict {
  const n = nutritionPerPortion(r);
  switch (id) {
    case "general": return { status: "repere", text: "Peut s’intégrer à une alimentation variée." };
    case "diabete": return n.glucides === null || n.fibres === null ? byValue(null, false, "") : byValue(n.glucides, n.glucides <= 30 && n.fibres >= 3, "Respecte le repère de glucides et de fibres ; à adapter au traitement.");
    case "hypertension": return byValue(n.sodium, (n.sodium ?? 1e9) <= 300, "Respecte le repère de sodium.");
    case "mrc": return n.potassium === null || n.phosphore === null ? byValue(null, false, "") : byValue(n.potassium, n.potassium <= 250 && n.phosphore <= 150, "Teneurs modérées, à valider individuellement par l’équipe soignante.");
    case "goutte": return ingredientRecords(r).every((x) => x?.vegetarian) ? { status: "repere", text: "Sans viande, poisson ni fruit de mer ; purines non chiffrées." } : { status: "adapter", text: "Contient viande ou poisson : portion à faire valider." };
    case "surpoids": return byValue(n.kcal, (n.kcal ?? 1e9) <= 200, "Respecte le repère énergétique.");
    case "sport": return n.proteines === null || n.glucides === null ? byValue(null, false, "") : byValue(n.proteines, n.proteines >= 10 || n.glucides >= 30, "Apport utile autour de l’effort, selon les besoins.");
    case "vegetarien": return ingredientRecords(r).every((x) => x?.vegetarian) ? { status: "repere", text: "Sans viande ni poisson." } : { status: "adapter", text: "Contient viande ou poisson." };
    case "sans-lactose": return ingredientRecords(r).some((x) => x?.lactose) ? { status: "adapter", text: "Contient un produit laitier." } : { status: "repere", text: "Sans produit laitier dans la recette." };
  }
}
