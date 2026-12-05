<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep menu generation and nutrition calculations in the existing shared engines; menu views only select and present their results to avoid duplicate formulas.
- Export personalized menu weeks through the existing PDF helper and a dedicated read-only sheet, so downloads reflect the displayed generated meals without another menu engine.
- Organize nutrient content under composition-nutritionnelle/category/nutrient routes with Outlet layouts and a shared section registry; hide empty groups and redirect legacy nutrient URLs to avoid duplicate content while preserving old links.
- Use the shared mineral table and reference-percentage helper for mineral sheets; keep serving bases explicit so mass, volume and salt servings cannot be confused.
- Keep fermentation recipe data and preparation parameters in one shared module; the recipe gallery and dialogs present the same records to avoid conflicting salt bases.
- Recipes live in src/data/recettes.ts grouped by `collection`; shared collection content in `collectionInfo`; /recettes lists, /recettes/$id renders the fiche — add recipes as data only.
- Keep the diabetes example program in src/data/diabeticMenus.ts and calculate ingredient totals with the shared menu engine; replacements compare with the original meal to prevent cumulative drift, and the read-only PDF sheet exports the displayed choices with a separate safety page to avoid overlapping text.
- Keep snack data in collations.ts and USDA-derived snackIngredients.ts; snackNutrition.ts calls the shared itemTotaux engine with verified values and tracks missing nutrients, so formulas stay single-source and clinical profiles never imply automatic approval.
- Export snacks through the shared PDF helper and read-only SnackRecipeSheet using explicit data-pdf-page boundaries; this preserves displayed substitutions and prevents text splitting across pages on different screen sizes.
