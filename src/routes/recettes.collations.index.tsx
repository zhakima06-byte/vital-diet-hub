import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, Search, Timer } from "lucide-react";
import { AppShell, MedicalDisclaimer } from "@/components/AppShell";
import { snackCategories, snacks, type SnackCategory } from "@/data/collations";
import { snackImages } from "@/data/snackImages";
import { snackIngredients } from "@/data/snackIngredients";
import { matchesSnackProfile, matchesSnackLimits, nutritionPerPortion, profiles, type ProfileId, type SnackLimits, type SnackNutrientKey } from "@/lib/snackNutrition";
import { useFavoris } from "@/lib/favoris";

export const Route = createFileRoute("/recettes/collations/")({
  head: () => ({ meta: [
    { title: "Mes collations saines — 40 recettes illustrées | NutriSanté" },
    { name: "description", content: "40 collations sucrées, salées, sportives et équilibrées, avec photos, quantités et valeurs nutritionnelles par portion." },
    { property: "og:title", content: "Mes collations saines — NutriSanté" },
    { property: "og:description", content: "Une bibliothèque de collations illustrées avec calcul nutritionnel et filtres par profil." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: CollationsPage,
});

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const fmt = (v: number | null, u = "") => (v === null ? "n.d." : `${Math.round(v)}${u}`);

function CollationsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<SnackCategory | "toutes">("toutes");
  const [profile, setProfile] = useState<ProfileId>("general");
  const [favOnly, setFavOnly] = useState(false);
  const [limitInputs, setLimitInputs] = useState<Partial<Record<SnackNutrientKey, string>>>({});
  const { isFavori } = useFavoris();
  const limits: SnackLimits = Object.fromEntries(Object.entries(limitInputs).filter(([, v]) => v !== "").map(([k, v]) => [k, Number(v)]));
  const list = snacks.filter((s) => {
    const text = norm([s.name, ...s.ingredients.map((i) => snackIngredients[i.ingredientId]?.nom ?? "")].join(" "));
    return (cat === "toutes" || s.category === cat) && text.includes(norm(q)) && matchesSnackProfile(s, profile) && matchesSnackLimits(s, limits) && (!favOnly || isFavori(`collation:${s.id}`));
  });
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-accent"}`;
  return (
    <AppShell>
      <Link to="/recettes" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Recettes</Link>
      <header className="mb-6">
        <p className="text-sm font-semibold text-tone-green">Recettes</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">Mes collations saines</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">40 collations faciles, avec quantités pesées et valeurs par portion calculées à partir de la table USDA.</p>
      </header>
      <div className="mb-4 relative max-w-xl"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une recette ou un ingrédient" aria-label="Rechercher une recette ou un ingrédient" className="h-11 w-full rounded-xl border border-input bg-card pl-9 pr-3" /></div>
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Catégorie">
        <Button variant="outline" className={chip(cat === "toutes")} aria-pressed={cat === "toutes"} onClick={() => setCat("toutes")}>Toutes</Button>
        {(Object.keys(snackCategories) as SnackCategory[]).map((c) => <Button variant="outline" key={c} className={`${chip(cat === c)} h-auto whitespace-normal text-left`} aria-pressed={cat === c} onClick={() => setCat(c)}>{snackCategories[c]}</Button>)}
        <Button variant="outline" className={chip(favOnly)} aria-pressed={favOnly} onClick={() => setFavOnly(!favOnly)}><Heart />Favoris</Button>
      </div>
      <label className="mb-2 flex max-w-xl flex-col gap-2 text-sm font-medium">Profil nutritionnel
        <select value={profile} onChange={(e) => { setProfile(e.target.value as ProfileId); setLimitInputs({}); }} className="h-10 w-full rounded-lg border border-input bg-card px-2">
          {profiles.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select></label>
      <p className="mb-4 text-sm text-muted-foreground">{profiles.find((p) => p.id === profile)?.rule}</p>
      {["diabete", "hypertension", "mrc", "goutte", "surpoids"].includes(profile) && <p className="mb-4 border-l-2 border-tone-blue pl-3 text-sm">Recettes à examiner, et non recettes médicalement validées. Cette suggestion doit être adaptée au contexte médical individuel.</p>}
      {["diabete", "hypertension", "mrc", "surpoids"].includes(profile) && <fieldset className="mb-6 border-y border-border py-4">
        <legend className="text-sm font-semibold">Limites prescrites par collation — facultatives</legend>
        <p className="mb-3 text-xs text-muted-foreground">Saisissez uniquement les limites fixées pour votre collation, pas les limites journalières. Les recettes avec données manquantes seront exclues pour le nutriment filtré.</p>
        <div className="grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">{([
          ...(profile === "diabete" ? [["glucides", "Glucides max. (g)"]] : []),
          ...(profile === "surpoids" ? [["kcal", "Énergie max. (kcal)"]] : []),
          ...(["hypertension", "mrc"].includes(profile) ? [["sodium", "Sodium max. (mg)"]] : []),
          ...(profile === "mrc" ? [["potassium", "Potassium max. (mg)"], ["phosphore", "Phosphore max. (mg)"], ["proteines", "Protéines max. (g)"]] : []),
        ] as [SnackNutrientKey, string][]).map(([key, label]) => <label key={key} className="text-xs font-medium">{label}<input type="number" min="0" step="any" value={limitInputs[key] ?? ""} onChange={e => setLimitInputs(prev => ({ ...prev, [key]: e.target.value }))} className="mt-1 h-10 w-full rounded-md border border-input bg-card px-2" /></label>)}</div>
        {Object.values(limits).some(v => v < 0 || !Number.isFinite(v)) && <p role="alert" className="mt-2 text-sm text-destructive">Une limite doit être positive ou nulle.</p>}
      </fieldset>}
      <p className="mb-3 text-sm font-medium">{list.length} recette{list.length > 1 ? "s" : ""}</p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => { const n = nutritionPerPortion(s); return (
          <Link key={s.id} to="/recettes/collations/$id" params={{ id: s.id }} className="group overflow-hidden rounded-lg border border-border bg-card shadow-soft motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">
            <div className="relative overflow-hidden"><img src={snackImages[s.id]} alt={s.name} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              {isFavori(`collation:${s.id}`) && <Heart className="absolute right-3 top-3 size-6 fill-current text-tone-pink" aria-label="Favori" />}</div>
            <div className="p-4"><span className="text-xs font-semibold uppercase text-tone-green">{snackCategories[s.category]}</span>
              <h2 className="mt-1 text-lg font-semibold leading-snug">{s.name}</h2>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground"><span><Timer className="mr-1 inline size-4" />{s.prep + s.cook} min</span><span>{fmt(n.kcal, " kcal")} / portion</span><span>{fmt(n.proteines, " g P")}</span></div>
            </div>
          </Link>); })}
      </div>
      {list.length === 0 && <p className="rounded-xl border border-border p-6 text-center text-muted-foreground">Aucune collation ne correspond à ces critères.</p>}
      <div className="mt-10"><MedicalDisclaimer /></div>
    </AppShell>
  );
}
