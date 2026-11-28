import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, Download, Printer, RefreshCw, ShieldAlert, Utensils } from "lucide-react";
import { AppShell, MedicalDisclaimer } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DiabeticWeekSheet, NutritionLine } from "@/components/DiabeticWeekSheet";
import { diabeticWeek, findDiabeticRecipe, recipeNutrition, dayNutrition, equivalentRecipes, ingredientLabel, diabetesSafety, diabetesTips, portionNote, sourceNote } from "@/data/diabeticMenus";
import { mealMeta } from "@/lib/menuGenerator";
import { exportElementToPdf } from "@/lib/pdf";

export const Route = createFileRoute("/recettes/menus-diabetiques/programme-7-jours")({
  head: () => ({ meta: [
    { title: "Menus diabétiques — programme 7 jours | NutriSanté" },
    { name: "description", content: "Sept journées pour adultes avec diabète de type 2 : 28 repas détaillés, portions, estimations nutritionnelles, remplacements et PDF. Exemples à individualiser." },
    { property: "og:title", content: "Menus diabétiques — programme 7 jours | NutriSanté" },
    { property: "og:description", content: "Des repas variés, inspirés de l’alimentation algérienne, avec recettes et conseils de sécurité." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: DiabeticProgram,
});

function DiabeticProgram() {
  const [week, setWeek] = useState(() => diabeticWeek.map((ids) => [...ids]));
  const [snacks, setSnacks] = useState(() => Array<boolean>(7).fill(true));
  const [day, setDay] = useState(0);
  const [detail, setDetail] = useState<string | null>(null);
  const [replacement, setReplacement] = useState<{ day: number; slot: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const sheetRef = useRef<HTMLDivElement>(null);
  const displayedWeek = week.map((ids, index) => ids.filter((id) => snacks[index] || findDiabeticRecipe(id).key !== "collation"));
  const ids = week[day] ?? [];
  const shownIds = displayedWeek[day] ?? [];
  const detailRecipe = detail ? findDiabeticRecipe(detail) : null;
  const originalId = replacement ? diabeticWeek[replacement.day]?.[replacement.slot] : undefined;
  const candidates = originalId ? equivalentRecipes(originalId) : [];
  const download = async () => {
    if (!sheetRef.current || busy) return;
    setBusy(true); setError("");
    try { await exportElementToPdf(sheetRef.current, "menus-diabetiques-7-jours.pdf"); }
    catch { setError("Le téléchargement a échoué. Réessayez ou utilisez l’impression."); }
    finally { setBusy(false); }
  };
  const replace = (id: string) => {
    if (!replacement) return;
    const target = replacement;
    setWeek((old) => old.map((items, index) => index === target.day ? items.map((item, slot) => slot === target.slot ? id : item) : items));
    setNotice(`Repas remplacé par « ${findDiabeticRecipe(id).name} ». Le total et le PDF sont mis à jour.`);
    setReplacement(null);
  };
  return <AppShell>
    <div className="no-print">
      <nav aria-label="Fil d’Ariane" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link to="/recettes" className="flex items-center gap-1 hover:text-foreground"><ArrowLeft className="size-4" />Recettes</Link><span>/</span><span>Menus diabétiques</span><span>/</span><span>Programme 7 jours</span>
      </nav>
      <header className="border-b border-border pb-6">
        <p className="mb-2 text-sm font-semibold text-tone-blue">Adultes · Diabète de type 2</p>
        <h1 className="text-3xl font-semibold">Menus diabétiques — 7 jours</h1>
        <p className="mt-3 max-w-3xl text-muted-foreground">Des repas variés et accessibles, inspirés de l’alimentation algérienne et méditerranéenne. Des exemples à adapter, pas une prescription.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={download} disabled={busy}><Download />{busy ? "Préparation du PDF…" : "Télécharger les 7 jours"}</Button>
          <Button variant="outline" onClick={() => window.print()}><Printer />Imprimer</Button>
        </div>
        {error && <p role="alert" className="mt-2 text-destructive">{error}</p>}
      </header>

      <section className="my-6 border-l-4 border-level-high bg-level-high-soft p-4">
        <h2 className="flex items-center gap-2 font-semibold"><ShieldAlert className="size-5 shrink-0" />À adapter avec votre équipe soignante</h2>
        <ul className="mt-2 space-y-2 text-sm">{diabetesSafety.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>

      <section className="my-8">
        <h2 className="text-xl font-semibold">Comment composer une assiette équilibrée quand on est diabétique ?</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="border-t-4 border-tone-green pt-3"><p className="text-xl font-semibold text-tone-green">½ de légumes</p><p className="mt-2 text-sm">Riches en fibres, ils contribuent à la satiété et ralentissent généralement l’absorption des glucides.</p></div>
          <div className="border-t-4 border-tone-blue pt-3"><p className="text-xl font-semibold text-tone-blue">¼ de protéines</p><p className="mt-2 text-sm">Poisson, poulet, œufs, viande maigre, légumineuses ou produits laitiers nature.</p></div>
          <div className="border-t-4 border-tone-violet pt-3"><p className="text-xl font-semibold text-tone-violet">¼ de féculents</p><p className="mt-2 text-sm">Pain complet, avoine, orge, riz complet ou légumineuses, en portion adaptée. Ces dernières apportent aussi des protéines.</p></div>
        </div>
        <p className="mt-4 text-sm">Ajoutez des matières grasses de bonne qualité en quantité raisonnable : huile d’olive, avocat, noix ou amandes. Associez les glucides aux protéines, aux fibres et à ces lipides plutôt que de les manger seuls.</p>
        <p className="mt-2 text-sm text-muted-foreground">Ces proportions sont un exemple au déjeuner et au dîner ; les quantités sont individualisées selon les besoins énergétiques, le poids, l’activité, le traitement et les glycémies.</p>
      </section>

      <section aria-label="Les sept journées" className="border-y border-border py-6">
        <h2 className="mb-4 text-xl font-semibold">Votre semaine</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {displayedWeek.map((items, index) => <Button key={index} variant="outline" onClick={() => { setDay(index); setNotice(""); }} aria-pressed={day === index}
            className={`h-auto min-h-28 flex-col items-start whitespace-normal p-4 text-left ${day === index ? "border-primary bg-primary/10" : ""}`}>
            <span className="flex w-full items-center justify-between font-semibold">Jour {index + 1}{day === index ? <Check /> : <ArrowRight />}</span>
            <span className="line-clamp-2 text-xs text-muted-foreground">{findDiabeticRecipe(items.find((id) => findDiabeticRecipe(id).key === "dejeuner") ?? "dej-1").name}</span>
            <span className="text-xs">≈ {Math.round(dayNutrition(items, index).kcal)} kcal</span>
          </Button>)}
        </div>
      </section>

      <section className="py-6" aria-label={`Repas du jour ${day + 1}`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-semibold">Jour {day + 1}</h2>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={snacks[day] ?? true} onChange={(e) => { const checked = e.target.checked; setSnacks((s) => s.map((v, i) => i === day ? checked : v)); }} />Inclure la collation (facultative)</label>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">La collation dépend de la faim, des besoins et du traitement ; elle n’est pas obligatoire. Sous insuline ou sulfamides, validez toute modification avec votre équipe soignante.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {ids.map((id, slot) => {
            const r = findDiabeticRecipe(id);
            if (r.key === "collation" && !snacks[day]) return null;
            return <article key={r.key} className="rounded-lg border border-border bg-card p-5">
              <p className="text-sm font-semibold text-tone-blue">{mealMeta[r.key].emoji} {mealMeta[r.key].label}{r.key === "collation" ? " · Facultative" : ""}</p>
              <h3 className="mt-2 text-lg font-semibold">{r.name}</h3>
              <p className="mt-3 text-sm"><NutritionLine value={recipeNutrition(r)} /></p>
              <p className="mt-2 text-xs text-muted-foreground">Préparation : {r.minutes} min · 1 personne</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => setDetail(id)} aria-label={`Voir la recette : ${r.name}`}><BookOpen />Voir la recette</Button>
                <Button variant="ghost" onClick={() => setReplacement({ day, slot })} aria-label={`Remplacer : ${r.name}`}><RefreshCw />Remplacer</Button>
              </div>
            </article>;
          })}
        </div>
        <div className="mt-5 border-t border-border pt-4"><h3 className="font-semibold">Total de la journée {snacks[day] ? "avec collation" : "sans collation"}</h3><p className="mt-2 text-sm"><NutritionLine value={dayNutrition(shownIds, day)} /></p></div>
        {notice && <p role="status" className="mt-3 text-sm text-tone-green">{notice}</p>}
      </section>

      <section className="border-t border-border py-6"><h2 className="text-xl font-semibold">Les bons repères au quotidien</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">{diabetesTips.map((s) => <li key={s} className="flex gap-2 text-sm"><Utensils className="mt-0.5 size-4 shrink-0 text-primary" />{s}</li>)}</ul>
        <p className="mt-5 text-xs text-muted-foreground">{portionNote}</p><p className="mt-2 text-xs text-muted-foreground">{sourceNote}</p>
      </section>
      <MedicalDisclaimer />

      <Dialog open={detailRecipe !== null} onOpenChange={(o) => { if (!o) setDetail(null); }}>
        {detailRecipe && <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto">
          <DialogHeader><DialogTitle className="pr-6 leading-normal">{detailRecipe.name}</DialogTitle><DialogDescription>{mealMeta[detailRecipe.key].label} · 1 personne · Préparation : {detailRecipe.minutes} min</DialogDescription></DialogHeader>
          <p className="rounded-md bg-tone-blue-soft p-3 text-sm"><NutritionLine value={recipeNutrition(detailRecipe)} /></p>
          <section><h3 className="font-semibold">Ingrédients et quantités</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{detailRecipe.ingredients.map((i) => <li key={i.foodId}>{ingredientLabel(i)}</li>)}</ul><p className="mt-3 text-xs text-muted-foreground">{portionNote}</p></section>
          <section><h3 className="font-semibold">Préparation</h3><ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">{detailRecipe.steps.map((s) => <li key={s}>{s}</li>)}</ol></section>
          <section className="border-l-4 border-tone-green bg-tone-green-soft p-3"><h3 className="font-semibold">Conseil pour le diabète</h3><p className="mt-1 text-sm">{detailRecipe.advice}</p></section>
          <p className="text-xs text-muted-foreground">{sourceNote} Cette suggestion doit être adaptée au contexte médical individuel.</p>
        </DialogContent>}
      </Dialog>
      <Dialog open={replacement !== null} onOpenChange={(o) => { if (!o) setReplacement(null); }}>
        <DialogContent className="max-h-[90dvh] max-w-2xl overflow-y-auto">
          <DialogHeader><DialogTitle>Remplacer ce repas</DialogTitle><DialogDescription>Propositions du même type de repas, à ±20 % d’énergie et ±10 g de glucides du repas initial. Ce n’est pas une équivalence pour le dosage d’insuline.</DialogDescription></DialogHeader>
          <div className="space-y-2">{candidates.map((r) => <Button key={r.id} variant="outline" className="h-auto w-full justify-between whitespace-normal p-3 text-left" onClick={() => replace(r.id)}>
            <span><span className="block font-semibold">{r.name}</span><span className="mt-1 block text-xs text-muted-foreground"><NutritionLine value={recipeNutrition(r)} /></span></span><ArrowRight />
          </Button>)}</div>
          {!candidates.length && <p className="text-sm">Aucune alternative suffisamment proche n’est disponible.</p>}
        </DialogContent>
      </Dialog>
    </div>
    <div aria-hidden="true" className="pointer-events-none fixed left-[-10000px] top-0 print:static print:left-auto print:pointer-events-auto"><div ref={sheetRef}><DiabeticWeekSheet week={displayedWeek} /></div></div>
  </AppShell>;
}
