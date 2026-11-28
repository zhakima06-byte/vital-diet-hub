import { dayNutrition, findDiabeticRecipe, ingredientLabel, recipeNutrition, diabetesSafety, portionNote, sourceNote, diabetesTips } from "@/data/diabeticMenus";
import { mealMeta, type Totaux } from "@/lib/menuGenerator";

export function NutritionLine({ value }: { value: Totaux }) {
  return <span>{Math.round(value.kcal)} kcal · Glucides {Math.round(value.glucides)} g · Protéines {Math.round(value.proteines)} g · Lipides {Math.round(value.lipides)} g</span>;
}

/** Feuille en lecture seule : exporte les choix réellement affichés, sans recalcul de besoins. */
export function DiabeticWeekSheet({ week }: { week: string[][] }) {
  return <div className="w-[760px] bg-background text-foreground print:w-full">
    {week.map((ids, day) => <section key={day} className="h-[1100px] p-8 print:h-auto print:break-after-page">
      <h1 className="text-xl font-semibold">NutriSanté · Dr ZALEGH</h1>
      <h2 className="mt-1 text-lg font-semibold">Menus diabétiques · Programme 7 jours · Jour {day + 1}</h2>
      <p className="mt-2 text-xs">{portionNote}</p>
      <p className="mt-2 text-xs font-semibold">½ assiette de légumes · ¼ de protéines · ¼ de féculents ou légumineuses, en portions adaptées.</p>
      <div className="mt-4 grid grid-cols-2 gap-5">
        {ids.map((id) => { const r = findDiabeticRecipe(id); return <section key={id} className="avoid-break border-t border-border pt-3">
          <h3 className="font-semibold">{mealMeta[r.key].label}{r.key === "collation" ? " (facultative)" : ""}</h3>
          <h4 className="mt-1 text-sm font-semibold">{r.name}</h4>
          <p className="mt-1 text-xs">Préparation : {r.minutes} min</p>
          <ul className="mt-2 text-xs leading-5">{r.ingredients.map((i) => <li key={i.foodId}>{ingredientLabel(i)}</li>)}</ul>
          <ol className="mt-2 list-decimal space-y-1 pl-4 text-xs">{r.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <p className="mt-2 text-xs font-semibold"><NutritionLine value={recipeNutrition(r)} /></p>
          <p className="mt-1 text-xs">{r.advice}</p>
        </section>; })}
      </div>
      <p className="mt-4 text-sm font-semibold">Total de cette journée : <NutritionLine value={dayNutrition(ids, day)} /></p>
      {!ids.some((id) => findDiabeticRecipe(id).key === "collation") && <p className="mt-1 text-xs">Collation non incluse dans cette journée et ses totaux.</p>}
      <div className="mt-4 border-t border-border pt-3 text-xs">
        <p className="font-semibold">Conseils et sécurité</p>
        <p className="mt-1">{diabetesTips.join(" ")}</p>
        {diabetesSafety.map((s) => <p key={s} className="mt-1">{s}</p>)}
        <p className="mt-2 text-muted-foreground">{sourceNote}</p>
      </div>
    </section>)}
  </div>;
}
