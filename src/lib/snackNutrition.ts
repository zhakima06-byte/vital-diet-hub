import { snackIngredients } from "@/data/snackIngredients";
import type { SnackRecipe } from "@/data/collations";
import { itemTotaux, zero } from "@/lib/menuGenerator";

export const snackNutrientKeys = ["kcal", "proteines", "glucides", "lipides", "fibres", "sodium", "potassium", "phosphore"] as const;
export type SnackNutrientKey = (typeof snackNutrientKeys)[number];
/** null = donnée indisponible pour au moins un ingrédient ; ne jamais afficher un total partiel comme complet. */
export type SnackNutrition = Record<SnackNutrientKey, number | null>;

export function nutritionPerPortion(r: SnackRecipe): SnackNutrition {
  const total = zero();
  const missing = new Set<SnackNutrientKey>();
  for (const i of r.ingredients) {
    const values = snackIngredients[i.ingredientId]?.per100g ?? {};
    const t = itemTotaux(i.ingredientId, i.grammes, values);
    for (const k of snackNutrientKeys) {
      const available = k === "kcal"
        ? [values.proteines, values.glucides, values.lipides].every(v => typeof v === "number")
        : typeof values[k] === "number";
      if (!available) missing.add(k);
      total[k] += t[k];
    }
  }
  return Object.fromEntries(snackNutrientKeys.map(k => [k, missing.has(k) ? null : total[k] / r.portions])) as SnackNutrition;
}

export const missingIngredients = (r: SnackRecipe) => r.ingredients.filter(i =>
  snackNutrientKeys.filter(k => k !== "kcal").some(k => typeof snackIngredients[i.ingredientId]?.per100g[k] !== "number")
).map(i => snackIngredients[i.ingredientId]?.nom ?? i.ingredientId);

export const scaleGrams = (g: number, from: number, to: number) => Math.round(g * to / from * 10) / 10;
export const portionWeight = (r: SnackRecipe) => r.ingredients.reduce((s, i) => s + i.grammes, 0) / r.portions;
export const formatNutrient = (n: number | null, unit: string) => n === null ? "Indisponible" : `${(Math.round(n * 10) / 10).toLocaleString("fr-FR")} ${unit}`;

/** Substitutions culinaires seulement : ni équivalence nutritionnelle ni adaptation médicale. */
export const snackSubstitutions: Record<string, string[]> = {
  pomme: ["poire"], poire: ["pomme"], noix: ["amande"], amande: ["noix"],
  fraise: ["framboise", "myrtille"], framboise: ["fraise", "myrtille"], myrtille: ["fraise", "framboise"],
  mangue: ["kiwi"], kiwi: ["mangue"], "fromage-blanc": ["yaourt"],
};
export function substituteSnack(r: SnackRecipe, replacements: Record<number, string>): SnackRecipe {
  return { ...r, ingredients: r.ingredients.map((i, index) => {
    const id = replacements[index];
    return id && snackSubstitutions[i.ingredientId]?.includes(id) ? { ...i, ingredientId: id } : i;
  }) };
}

export type ProfileId = "general" | "diabete" | "hypertension" | "mrc" | "goutte" | "surpoids" | "sport" | "vegetarien" | "sans-lactose";
export type ProfileVerdict = { status: "repere" | "adapter" | "indisponible"; text: string };
export const profiles: { id: ProfileId; label: string; rule: string }[] = [
  { id: "general", label: "Population générale", rule: "Portions indicatives à intégrer aux repas de la journée. Vérifier allergies et tolérance." },
  { id: "diabete", label: "Diabète", rule: "Comparer les glucides par portion avec l’objectif fixé par votre équipe soignante, le traitement et les autres repas." },
  { id: "hypertension", label: "Hypertension artérielle", rule: "Comparer le sodium par portion avec votre objectif quotidien ; vérifier le sel des produits utilisés." },
  { id: "mrc", label: "Maladie rénale chronique", rule: "Aucune adaptation automatique au DFG, à la kaliémie ou à la phosphatémie. Les limites par collation doivent être fixées par l’équipe soignante." },
  { id: "goutte", label: "Hyperuricémie et goutte", rule: "Purines non disponibles : aucune recette n’est validée automatiquement. Faire vérifier notamment le thon et le poulet." },
  { id: "surpoids", label: "Surpoids et obésité", rule: "Comparer l’énergie par portion avec votre programme quotidien ; une collation n’est pas systématiquement nécessaire." },
  { id: "sport", label: "Nutrition sportive", rule: "Recettes sportives à choisir selon l’effort, les repas et la tolérance digestive, sans apport garanti pour tous." },
  { id: "vegetarien", label: "Alimentation végétarienne", rule: "Recettes sans viande ni poisson ; peuvent contenir œufs et laitages." },
  { id: "sans-lactose", label: "Alimentation sans lactose", rule: "Recettes sans ingrédient laitier. Vérifier les étiquettes et les traces ; ce filtre ne certifie pas l’absence d’allergènes." },
];

export function evaluateProfile(r: SnackRecipe, id: ProfileId): ProfileVerdict {
  const n = nutritionPerPortion(r);
  const medical = (text: string, values: (number | null)[]): ProfileVerdict => ({
    status: values.some(v => v === null) ? "indisponible" : "adapter",
    text: values.some(v => v === null) ? "Données incomplètes : validation nutritionnelle impossible." : text,
  });
  switch (id) {
    case "general": return { status: "repere", text: "Portion indicative ; vérifier les allergies et les apports de la journée." };
    case "diabete": return medical(`Glucides : ${formatNutrient(n.glucides, "g")} ; fibres : ${formatNutrient(n.fibres, "g")}. À valider selon le traitement.`, [n.glucides, n.fibres]);
    case "hypertension": return medical(`Sodium : ${formatNutrient(n.sodium, "mg")}. À comparer à votre objectif prescrit.`, [n.sodium]);
    case "mrc": return medical(`Potassium : ${formatNutrient(n.potassium, "mg")} ; phosphore : ${formatNutrient(n.phosphore, "mg")}. Validation rénale individuelle nécessaire.`, [n.potassium, n.phosphore, n.proteines, n.sodium]);
    case "goutte": return { status: "indisponible", text: `Purines non disponibles. ${r.ingredients.some(i => ["thon", "poulet"].includes(i.ingredientId)) ? "Contient thon ou poulet : choix à faire valider." : "Sans viande ni poisson ne signifie pas adapté à la goutte."}` };
    case "surpoids": return medical(`Énergie : ${formatNutrient(n.kcal, "kcal")}. À comparer à votre programme individuel.`, [n.kcal]);
    case "sport": return medical(`Protéines : ${formatNutrient(n.proteines, "g")} ; glucides : ${formatNutrient(n.glucides, "g")}. À adapter à l’effort.`, [n.proteines, n.glucides]);
    case "vegetarien": return r.ingredients.every(i => snackIngredients[i.ingredientId]?.vegetarian === true) ? { status: "repere", text: "Sans viande ni poisson." } : { status: "adapter", text: "Contient viande ou poisson, ou un ingrédient non vérifié." };
    case "sans-lactose": return r.ingredients.every(i => snackIngredients[i.ingredientId]?.lactose === false) ? { status: "repere", text: "Sans ingrédient laitier ; vérifier les étiquettes et les traces." } : { status: "adapter", text: "Contient un produit laitier ou un ingrédient non vérifié." };
  }
}

export type SnackLimits = Partial<Record<SnackNutrientKey, number>>;
/** Compare uniquement aux limites saisies ; ne déduit jamais une prescription des analyses. */
export function matchesSnackLimits(r: SnackRecipe, limits: SnackLimits): boolean {
  const n = nutritionPerPortion(r);
  return snackNutrientKeys.every(k => {
    const limit = limits[k];
    const value = n[k];
    return limit === undefined || (Number.isFinite(limit) && limit >= 0 && value !== null && value <= limit);
  });
}

export function matchesSnackProfile(r: SnackRecipe, profile: ProfileId): boolean {
  if (profile === "vegetarien" || profile === "sans-lactose") return evaluateProfile(r, profile).status === "repere";
  if (profile === "sport") return r.category === "sportives";
  return true; // un profil médical affiche les recettes à examiner, jamais une liste présumée adaptée
}