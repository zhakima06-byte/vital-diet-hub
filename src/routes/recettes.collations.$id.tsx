import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Download, Heart, Minus, Plus, Printer, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppShell, MedicalDisclaimer } from "@/components/AppShell";
import { getSnack, snackCategories, type SnackRecipe } from "@/data/collations";
import { SnackRecipeSheet, snackNutritionLabels as labels } from "@/components/SnackRecipeSheet";
import { snackImages } from "@/data/snackImages";
import { snackIngredients, snackSourceUrl } from "@/data/snackIngredients";
import { evaluateProfile, formatNutrient, missingIngredients, nutritionPerPortion, portionWeight, profiles, scaleGrams, snackSubstitutions, substituteSnack } from "@/lib/snackNutrition";
import { useFavoris } from "@/lib/favoris";
import { dateKey, useJournal } from "@/lib/journal";
import { exportElementToPdf } from "@/lib/pdf";

export const Route = createFileRoute("/recettes/collations/$id")({
  loader: ({ params }) => { const recipe = getSnack(params.id); if (!recipe) throw notFound(); return { recipe }; },
  head: ({ loaderData }) => {
    const r = loaderData?.recipe;
    const title = r ? `${r.name} — collation saine | NutriSanté` : "Collation indisponible | NutriSanté";
    const desc = r ? `${r.description} Quantités, préparation et valeurs nutritionnelles par portion.` : "Collation introuvable.";
    return { meta: [{ title }, { name: "description", content: desc }, { property: "og:title", content: title }, { property: "og:description", content: desc }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }, ...(r ? [] : [{ name: "robots", content: "noindex" }])] };
  },
  component: SnackPage,
});

const verdictStyle = { repere: "border-tone-green/40 bg-tone-green-soft", adapter: "border-level-high/40 bg-level-high-soft", indisponible: "border-border bg-muted" };

function SnackPage() {
  const { recipe: r } = Route.useLoaderData();
  return <SnackDetail key={r.id} recipe={r} />;
}

function SnackDetail({ recipe: r }: { recipe: SnackRecipe }) {
  const [portions, setPortions] = useState(r.portions);
  const [replacements, setReplacements] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState(false);
  const [consumePortions, setConsumePortions] = useState(1);
  const changed = substituteSnack(r, replacements);
  const modified = changed.ingredients.some((i, index) => i.ingredientId !== r.ingredients[index]?.ingredientId);
  const sheet = useRef<HTMLDivElement>(null);
  const { isFavori, toggle } = useFavoris();
  const { ajouter } = useJournal();
  const fav = isFavori(`collation:${r.id}`);
  const n = nutritionPerPortion(changed);
  const missing = missingIngredients(changed);
  const exportPdf = async () => {
    if (!sheet.current || busy) return;
    setBusy(true);
    try { await exportElementToPdf(sheet.current, `collation-${r.id}.pdf`); }
    catch { toast.error("Le PDF n’a pas pu être créé. Réessayez ou utilisez l’impression."); }
    finally { setBusy(false); }
  };
  const addToJournal = () => {
    if (n.kcal === null) { toast.error("Énergie indisponible : ajout impossible sans valeur vérifiée."); return; }
    ajouter(dateKey(), { id: crypto.randomUUID(), foodId: `collation:${r.id}`, nom: `${r.name}${modified ? " (modifiée)" : ""} · ${consumePortions} portion(s)`, grammes: Math.round(portionWeight(changed) * consumePortions), kcal: Math.round(n.kcal * consumePortions), repas: "collation" });
    toast.success("Collation ajoutée au journal d’aujourd’hui.");
  };
  return (
    <AppShell>
      <Link to="/recettes/collations" className="no-print mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Mes collations saines</Link>
      <article className="no-print space-y-6 bg-background">
        <div className="border-b border-border pb-6 md:grid md:grid-cols-2 md:gap-6">
          <img src={snackImages[r.id]} alt={r.name} width={1024} height={768} className="aspect-[4/3] h-full w-full object-cover" />
          <div className="py-5 md:py-0"><span className="text-xs font-semibold uppercase text-tone-green">{snackCategories[r.category]}</span>
            <h1 className="mt-1 text-3xl font-semibold">{r.name}</h1><p className="mt-3 text-muted-foreground">{r.description}</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {[["Préparation", `${r.prep} min`], ["Cuisson", r.cook ? `${r.cook} min` : "Aucune"], ["Repos", r.rest ? `${r.rest} min` : "Aucun"], ["Difficulté", r.difficulty]].map(([a, b]) => <div key={a} className="rounded-xl bg-muted p-3"><dt className="text-muted-foreground">{a}</dt><dd className="font-semibold">{b}</dd></div>)}
            </dl>
            <div className="no-print mt-5 flex flex-wrap gap-2">
              <Button variant={fav ? "default" : "outline"} onClick={() => toggle(`collation:${r.id}`)} aria-pressed={fav}><Heart className={fav ? "fill-current" : ""} />{fav ? "Dans mes favoris" : "Ajouter aux favoris"}</Button>
              <Button variant="outline" onClick={() => window.print()}><Printer />Imprimer</Button>
              <Button variant="outline" disabled={busy} onClick={exportPdf}><Download />{busy ? "Création…" : "PDF"}</Button>
            </div></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="border-b border-border pb-5">
            <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">Ingrédients</h2>
              <div className="flex items-center gap-2" aria-label="Nombre de portions"><Button className="no-print" size="icon" variant="outline" aria-label="Moins de portions" onClick={() => setPortions(Math.max(1, portions - 1))}><Minus /></Button><span className="min-w-20 text-center text-sm font-semibold">{portions} portion{portions > 1 ? "s" : ""}</span><Button className="no-print" size="icon" variant="outline" aria-label="Plus de portions" onClick={() => setPortions(Math.min(12, portions + 1))}><Plus /></Button></div></div>
            <ul className="mt-4 divide-y divide-border text-sm">{changed.ingredients.map((i, index) => <li key={index} className="py-2"><div className="flex justify-between gap-3"><span>{snackIngredients[i.ingredientId]?.nom}</span><strong className="whitespace-nowrap">{scaleGrams(i.grammes, r.portions, portions).toLocaleString("fr-FR")} g</strong></div>
              {(snackSubstitutions[r.ingredients[index]?.ingredientId ?? ""]?.length ?? 0) > 0 && <label className="mt-2 block text-xs text-muted-foreground">Substitution
                <select aria-label={`Substitution ingrédient ${index + 1}`} value={i.ingredientId} onChange={e => setReplacements(prev => ({ ...prev, [index]: e.target.value }))} className="mt-1 w-full rounded-md border border-input bg-card p-2 text-foreground">
                  {[r.ingredients[index]?.ingredientId ?? "", ...(snackSubstitutions[r.ingredients[index]?.ingredientId ?? ""] ?? [])].map(id => <option key={id} value={id}>{snackIngredients[id]?.nom}</option>)}
                </select></label>}
            </li>)}</ul>
            <p className="mt-3 text-xs text-muted-foreground">Quantités pesées en grammes, liquides compris. Une portion reste identique : seul le nombre de portions préparées change.</p>
          </section>
          <section className="border-b border-border pb-5"><h2 className="text-lg font-semibold">Préparation</h2>
            <ol className="mt-4 space-y-3 text-sm">{r.steps.map((s, i) => <li key={s} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-tone-green-soft text-xs font-bold text-tone-green">{i + 1}</span>{s}</li>)}</ol>
            {modified && <p className="mt-4 text-sm text-muted-foreground">Version modifiée : utilisez les ingrédients affichés ci-contre ; adaptez leur texture dans les étapes originales. Photo de la version originale.</p>}</section>
        </div>
        <section className="border-b border-border pb-6">
          <h2 className="text-lg font-semibold">Valeurs nutritionnelles pour 1 portion</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{(Object.keys(labels) as (keyof typeof labels)[]).map((k) => <div key={k} className="rounded-lg bg-muted p-3"><p className="text-xs text-muted-foreground">{labels[k][0]}</p><p className="text-base font-semibold">{formatNutrient(n[k], labels[k][1])}</p></div>)}</div>
          {missing.length > 0 && <p className="mt-3 rounded-xl border border-level-high/40 bg-level-high-soft p-3 text-sm">Donnée indisponible pour : {missing.join(", ")}. Aucune valeur n’a été estimée.</p>}
          <p className="mt-3 text-xs text-muted-foreground">Source : USDA SR Legacy 2018 (<a className="underline" href={snackSourceUrl}>table officielle</a>). Quantités de partie comestible selon l’état indiqué ; cuisson et pertes non modélisées. Glucides disponibles = glucides totaux USDA moins fibres. Énergie estimée par le moteur partagé (4/4/9), hors énergie des fibres. Produits de marque : vérifier leur étiquette ou Open Food Facts ; aucune recherche Open Food Facts automatique.</p>
          <details className="mt-3 text-xs"><summary className="cursor-pointer font-semibold">Références des ingrédients</summary><ul className="mt-2 space-y-1">{changed.ingredients.map((i, index) => <li key={index}>{snackIngredients[i.ingredientId]?.nom} — {snackIngredients[i.ingredientId]?.ndb ? `USDA NDB ${snackIngredients[i.ingredientId]?.ndb}` : "référence indisponible"}</li>)}</ul></details>
          <div className="mt-5 flex flex-wrap items-end gap-3"><label className="text-sm font-medium">Portions à consommer aujourd’hui<select aria-label="Portions à consommer" value={consumePortions} onChange={e => setConsumePortions(Number(e.target.value))} className="ml-2 rounded-md border border-input bg-card p-2">{[0.5, 1, 1.5, 2].map(value => <option key={value} value={value}>{value.toLocaleString("fr-FR")}</option>)}</select></label><Button variant="outline" disabled={n.kcal === null} onClick={addToJournal}><Utensils />Ajouter à mon journal</Button><Button asChild variant="link"><Link to="/compteur">Voir mon compteur</Link></Button></div>
        </section>
        <section className="border-b border-border pb-6"><h2 className="text-lg font-semibold">Précautions par profil — sans validation automatique</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">{profiles.map((p) => { const v = evaluateProfile(changed, p.id); return <div key={p.id} className={`rounded-lg border p-3 text-sm ${verdictStyle[v.status]}`}><p className="font-semibold">{p.label}</p><p>{v.text}</p></div>; })}</div>
          <p className="mt-3 text-sm font-medium">Cette suggestion doit être adaptée au contexte médical individuel. En cas de maladie rénale chronique, les apports dépendent du DFG, de la kaliémie, de la phosphatémie et des besoins nutritionnels individuels.</p>
        </section>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="avoid-break rounded-2xl border border-tone-blue/40 bg-tone-blue-soft p-5"><h2 className="text-lg font-semibold">Conservation</h2><p className="mt-2 text-sm">{r.storage}</p></section>
          <section className="avoid-break rounded-2xl border border-tone-violet/40 bg-tone-violet-soft p-5"><h2 className="text-lg font-semibold">Substitutions et conseil</h2><p className="mt-2 text-sm">{r.tip} Toute substitution modifie les valeurs nutritionnelles.</p></section>
        </div>
        <p className="text-sm">Allergies : vérifier lait, œufs, arachide, fruits à coque, sésame et gluten selon les ingrédients ; ces recettes ne sont pas certifiées sans allergènes. Graines de chia : bien hydrater. Préparations avec œuf : cuire à cœur.</p>
        <p className="text-xs text-muted-foreground">Photos culinaires générées, représentant les recettes originales. La catégorie « anti-inflammatoires » n’implique aucun effet thérapeutique garanti.</p>
        <MedicalDisclaimer />
      </article>
      <SnackRecipeSheet ref={sheet} recipe={changed} portions={portions} modified={modified} />
    </AppShell>
  );
}
