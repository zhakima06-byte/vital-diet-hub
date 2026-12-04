import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, Heart, Search, Timer } from "lucide-react";
import { AppShell, MedicalDisclaimer } from "@/components/AppShell";
import { snackCategories, snacks, type SnackCategory } from "@/data/collations";
import { snackImages } from "@/data/snackImages";
import { snackIngredients } from "@/data/snackIngredients";
import { evaluateProfile, nutritionPerPortion, profiles, type ProfileId } from "@/lib/snackNutrition";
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
  const { isFavori } = useFavoris();
  const list = useMemo(() => snacks.filter((s) => {
    const text = norm([s.name, ...s.ingredients.map((i) => snackIngredients[i.ingredientId]?.nom ?? "")].join(" "));
    return (cat === "toutes" || s.category === cat) && text.includes(norm(q)) && (profile === "general" || evaluateProfile(s, profile).status === "repere") && (!favOnly || isFavori(`collation:${s.id}`));
  }), [q, cat, profile, favOnly, isFavori]);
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
        <button className={chip(cat === "toutes")} aria-pressed={cat === "toutes"} onClick={() => setCat("toutes")}>Toutes</button>
        {(Object.keys(snackCategories) as SnackCategory[]).map((c) => <button key={c} className={chip(cat === c)} aria-pressed={cat === c} onClick={() => setCat(c)}>{snackCategories[c]}</button>)}
        <button className={chip(favOnly)} aria-pressed={favOnly} onClick={() => setFavOnly(!favOnly)}><Heart className="mr-1 inline size-4" />Favoris</button>
      </div>
      <label className="mb-2 block text-sm font-medium">Profil nutritionnel
        <select value={profile} onChange={(e) => setProfile(e.target.value as ProfileId)} className="ml-2 h-10 rounded-lg border border-input bg-card px-2">
          {profiles.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select></label>
      <p className="mb-6 text-sm text-muted-foreground">{profiles.find((p) => p.id === profile)?.rule} {profile !== "general" && "Repère indicatif, ne vaut pas validation médicale."}</p>
      <p className="mb-3 text-sm font-medium">{list.length} recette{list.length > 1 ? "s" : ""}</p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => { const n = nutritionPerPortion(s); return (
          <Link key={s.id} to="/recettes/collations/$id" params={{ id: s.id }} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-transform hover:-translate-y-0.5">
            <div className="relative overflow-hidden"><img src={snackImages[s.id]} alt={s.name} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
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
