import { forwardRef } from "react";
import type { SnackRecipe } from "@/data/collations";
import { snackImages } from "@/data/snackImages";
import { snackIngredients, snackSourceUrl } from "@/data/snackIngredients";
import { evaluateProfile, formatNutrient, nutritionPerPortion, profiles, scaleGrams } from "@/lib/snackNutrition";
import { MedicalDisclaimer } from "@/components/AppShell";

export const snackNutritionLabels = { kcal: ["Énergie", "kcal"], proteines: ["Protéines", "g"], glucides: ["Glucides", "g"], lipides: ["Lipides", "g"], fibres: ["Fibres", "g"], sodium: ["Sodium", "mg"], potassium: ["Potassium", "mg"], phosphore: ["Phosphore", "mg"] } as const;

/** Feuille en lecture seule ; reçoit exactement la recette et les substitutions affichées. */
export const SnackRecipeSheet = forwardRef<HTMLDivElement, { recipe: SnackRecipe; portions: number; modified: boolean }>(function SnackRecipeSheet({ recipe: r, portions, modified }, ref) {
  const n = nutritionPerPortion(r);
  const header = <header className="mb-5 border-b border-border pb-3"><p className="font-display text-xl font-bold">NutriSanté · <span className="text-tone-blue">Dr ZALEGH</span></p><p className="text-sm text-muted-foreground">Mes collations saines · {r.name}{modified && " · version modifiée"}</p></header>;
  return <div ref={ref} className="snack-print-sheet" aria-hidden="true">
    <section data-pdf-page className="snack-pdf-page">
      {header}<h1 className="mb-3 text-2xl font-semibold">{r.name}</h1><p className="mb-4 text-sm">{r.description}</p>
      <img src={snackImages[r.id]} alt={r.name} className="mb-4 h-60 w-full object-cover" />
      <p className="mb-3 text-sm">{portions} portions · préparation {r.prep} min · cuisson {r.cook} min · repos {r.rest} min · {r.difficulty}</p>
      <h2 className="text-lg font-semibold">Ingrédients pour {portions} portions</h2>
      <ul className="mb-4 mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">{r.ingredients.map((i, index) => <li key={index}>{snackIngredients[i.ingredientId]?.nom} : <strong>{scaleGrams(i.grammes, r.portions, portions).toLocaleString("fr-FR")} g</strong></li>)}</ul>
      <h2 className="text-lg font-semibold">Valeurs pour une portion</h2>
      <dl className="mt-2 grid grid-cols-4 gap-3">{(Object.keys(snackNutritionLabels) as (keyof typeof snackNutritionLabels)[]).map(k => <div key={k} className="border-b border-border pb-2"><dt className="text-xs text-muted-foreground">{snackNutritionLabels[k][0]}</dt><dd className="text-sm font-semibold">{formatNutrient(n[k], snackNutritionLabels[k][1])}</dd></div>)}</dl>
      <p className="mt-4 text-xs text-muted-foreground">Estimations USDA selon les ingrédients ; données absentes signalées « Indisponible ». La photo culinaire est générée et représente la recette originale, pas nécessairement les substitutions.</p>
    </section>
    <section data-pdf-page className="snack-pdf-page">
      {header}<h2 className="text-xl font-semibold">Préparation</h2>
      <ol className="mt-4 space-y-4 text-sm">{r.steps.map((s, index) => <li key={index}><strong>{index + 1}. </strong>{s}</li>)}</ol>
      {modified && <p className="mt-4 border-l-2 border-primary pl-3 text-sm">Substitutions : suivre les ingrédients modifiés de la page 1 ; adapter leur découpe et leur texture dans les étapes originales.</p>}
      <h2 className="mb-2 mt-8 text-lg font-semibold">Conservation</h2><p className="text-sm">{r.storage}</p>
      <h2 className="mb-2 mt-8 text-lg font-semibold">Substitutions et conseil</h2><p className="text-sm">{r.tip} Les substitutions modifient les valeurs nutritionnelles, la texture et les allergènes.</p>
      <h2 className="mb-2 mt-8 text-lg font-semibold">Sources et méthode</h2>
      <p className="text-sm">USDA SR Legacy 2018 : grammes de partie comestible, selon l’état indiqué. Glucides disponibles = glucides totaux USDA moins fibres. Énergie calculée par le moteur partagé (4 kcal/g de protéines et glucides, 9 kcal/g de lipides), hors énergie des fibres. Variations et pertes de cuisson non modélisées. Les produits de marque peuvent différer ; vérifier l’étiquette ou Open Food Facts.</p>
      <p className="mt-3 break-all text-xs">{snackSourceUrl}</p>
      <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-1 text-xs">{r.ingredients.map((i, index) => { const item = snackIngredients[i.ingredientId]; return <li key={index}>{item?.nom} : {item?.ndb ? `USDA NDB ${item.ndb}` : "référence indisponible"}</li>; })}</ul>
    </section>
    <section data-pdf-page className="snack-pdf-page">
      {header}<h2 className="text-xl font-semibold">Précautions et profils nutritionnels</h2>
      <p className="my-4 text-sm font-semibold">Cette suggestion doit être adaptée au contexte médical individuel. Aucun profil pathologique n’est validé automatiquement.</p>
      <div className="space-y-3">{profiles.map(p => <div key={p.id} className="border-b border-border pb-2 text-sm"><h3 className="font-semibold">{p.label}</h3><p>{evaluateProfile(r, p.id).text}</p></div>)}</div>
      <p className="my-4 text-sm">MRC : DFG, kaliémie, phosphatémie, stade, dialyse, état nutritionnel et apports de la journée doivent être pris en compte par l’équipe soignante. Vérifier les allergies, notamment lait, œufs, arachide, fruits à coque, sésame et gluten selon les ingrédients. Ne pas consommer une préparation crue contenant de l’œuf.</p>
      <MedicalDisclaimer />
    </section>
  </div>;
});