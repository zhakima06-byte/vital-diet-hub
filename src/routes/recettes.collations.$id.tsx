import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, Download, Heart, Minus, Plus, Printer, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppShell, MedicalDisclaimer } from "@/components/AppShell";
import { getSnack, snackCategories } from "@/data/collations";
import { snackImages } from "@/data/snackImages";
import { snackIngredients, snackSourceUrl } from "@/data/snackIngredients";
import { evaluateProfile, missingIngredients, nutritionPerPortion, portionWeight, profiles, scaleGrams } from "@/lib/snackNutrition";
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

const labels = { kcal: ["Énergie", "kcal"], proteines: ["Protéines", "g"], glucides: ["Glucides", "g"], lipides: ["Lipides", "g"], fibres: ["Fibres", "g"], sodium: ["Sodium", "mg"], potassium: ["Potassium", "mg"], phosphore: ["Phosphore", "mg"] } as const;
const verdictStyle = { repere: "border-tone-green/40 bg-tone-green-soft", adapter: "border-level-high/40 bg-level-high-soft", indisponible: "border-border bg-muted" };

function SnackPage() {
  const { recipe: r } = Route.useLoaderData();
  const [portions, setPortions] = useState(r.portions);
  const sheet = useRef<HTMLElement>(null);
  const { isFavori, toggle } = useFavoris();
  const { ajouter } = useJournal();
  const fav = isFavori(`collation:${r.id}`);
  const n = nutritionPerPortion(r);
  const missing = missingIngredients(r);
  const addToJournal = () => {
    if (n.kcal === null) { toast.error("Énergie indisponible : ajout impossible sans valeur vérifiée."); return; }
    ajouter(dateKey(), { id: `${Date.now()}`, foodId: `collation:${r.id}`, nom: r.name, grammes: Math.round(portionWeight(r)), kcal: Math.round(n.kcal), repas: "collation" });
    toast.success("Collation ajoutée au journal d’aujourd’hui.");
  };
  return (
    <AppShell>
      <Link to="/recettes/collations" className="no-print mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Mes collations saines</Link>
      <article ref={sheet} className="print-sheet space-y-6 bg-background">
        <div className="overflow-hidden rounded-3xl border border-border bg-card md:grid md:grid-cols-2">
          <img src={snackImages[r.id]} alt={r.name} width={1024} height={768} className="aspect-[4/3] h-full w-full object-cover" />
          <div className="p-5 sm:p-7"><span className="text-xs font-semibold uppercase text-tone-green">{snackCategories[r.category]}</span>
            <h1 className="mt-1 text-3xl font-semibold">{r.name}</h1><p className="mt-3 text-muted-foreground">{r.description}</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {[["Préparation", `${r.prep} min`], ["Cuisson", r.cook ? `${r.cook} min` : "Aucune"], ["Repos", r.rest ? `${r.rest} min` : "Aucun"], ["Difficulté", r.difficulty]].map(([a, b]) => <div key={a} className="rounded-xl bg-muted p-3"><dt className="text-muted-foreground">{a}</dt><dd className="font-semibold">{b}</dd></div>)}
            </dl>
            <div className="no-print mt-5 flex flex-wrap gap-2">
              <Button variant={fav ? "default" : "outline"} onClick={() => toggle(`collation:${r.id}`)} aria-pressed={fav}><Heart className={fav ? "fill-current" : ""} />{fav ? "Dans mes favoris" : "Ajouter aux favoris"}</Button>
              <Button variant="outline" onClick={() => window.print()}><Printer />Imprimer</Button>
              <Button variant="outline" onClick={() => sheet.current && exportElementToPdf(sheet.current, `collation-${r.id}.pdf`)}><Download />PDF</Button>
              <Button variant="outline" onClick={addToJournal}><Utensils />Ajouter à mon journal</Button>
            </div></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="avoid-break rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between gap-3"><h2 className="text-lg font-semibold">Ingrédients</h2>
              <div className="flex items-center gap-2" aria-label="Nombre de portions"><Button className="no-print" size="icon" variant="outline" aria-label="Moins de portions" onClick={() => setPortions(Math.max(1, portions - 1))}><Minus /></Button><span className="min-w-20 text-center text-sm font-semibold">{portions} portion{portions > 1 ? "s" : ""}</span><Button className="no-print" size="icon" variant="outline" aria-label="Plus de portions" onClick={() => setPortions(Math.min(12, portions + 1))}><Plus /></Button></div></div>
            <ul className="mt-4 divide-y divide-border text-sm">{r.ingredients.map((i) => <li key={i.ingredientId} className="flex justify-between gap-3 py-2"><span>{snackIngredients[i.ingredientId]?.nom}</span><strong className="whitespace-nowrap">{scaleGrams(i.grammes, r.portions, portions).toLocaleString("fr-FR")} {i.ingredientId === "lait" || i.ingredientId === "eau" ? "g (≈ ml)" : "g"}</strong></li>)}</ul>
          </section>
          <section className="avoid-break rounded-2xl border border-border bg-card p-5"><h2 className="text-lg font-semibold">Préparation</h2>
            <ol className="mt-4 space-y-3 text-sm">{r.steps.map((s, i) => <li key={s} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-tone-green-soft text-xs font-bold text-tone-green">{i + 1}</span>{s}</li>)}</ol></section>
        </div>
        <section className="avoid-break rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Valeurs nutritionnelles pour 1 portion</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{(Object.keys(labels) as (keyof typeof labels)[]).map((k) => <div key={k} className="rounded-xl bg-muted p-3"><p className="text-xs text-muted-foreground">{labels[k][0]}</p><p className="text-lg font-semibold">{n[k] === null ? "Indisponible" : `${Math.round(n[k]! * 10) / 10} ${labels[k][1]}`}</p></div>)}</div>
          {missing.length > 0 && <p className="mt-3 rounded-xl border border-level-high/40 bg-level-high-soft p-3 text-sm">Donnée indisponible pour : {missing.join(", ")}. Aucune valeur n’a été estimée.</p>}
          <p className="mt-3 text-xs text-muted-foreground">Source : USDA FoodData Central, SR Legacy 2018 (<a className="underline" href={snackSourceUrl}>table téléchargée</a>), à partir des quantités crues ou prêtes à l’emploi indiquées ; pertes et variations liées à la cuisson non modélisées. Énergie estimée par la méthode d’Atwater (4/4/9). Les produits de marque peuvent différer : vérifier leur étiquette ou Open Food Facts.</p>
        </section>
        <section className="avoid-break rounded-2xl border border-border bg-card p-5"><h2 className="text-lg font-semibold">Repères par profil</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">{profiles.map((p) => { const v = evaluateProfile(r, p.id); return <div key={p.id} className={`rounded-xl border p-3 text-sm ${verdictStyle[v.status]}`}><p className="font-semibold">{p.label}</p><p>{v.text}</p></div>; })}</div>
          <p className="mt-3 text-sm font-medium">Cette suggestion doit être adaptée au contexte médical individuel. En cas de maladie rénale chronique, les apports dépendent du DFG, de la kaliémie, de la phosphatémie et des besoins nutritionnels individuels.</p>
        </section>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="avoid-break rounded-2xl border border-tone-blue/40 bg-tone-blue-soft p-5"><h2 className="text-lg font-semibold">Conservation</h2><p className="mt-2 text-sm">{r.storage}</p></section>
          <section className="avoid-break rounded-2xl border border-tone-violet/40 bg-tone-violet-soft p-5"><h2 className="text-lg font-semibold">Substitutions et conseil</h2><p className="mt-2 text-sm">{r.tip} Toute substitution modifie les valeurs nutritionnelles.</p></section>
        </div>
        <MedicalDisclaimer />
      </article>
    </AppShell>
  );
}
