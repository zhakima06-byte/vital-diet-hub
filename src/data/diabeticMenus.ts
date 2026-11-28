import { getFood } from "@/data/foods";
import { somme, totalJour, type MealKey, type MenuItem, type DayMenu } from "@/lib/menuGenerator";

export type DiabeticRecipe = {
  id: string;
  key: MealKey;
  name: string;
  ingredients: { foodId: string; grams: number }[];
  steps: string[];
  minutes: number;
  advice: string;
};
const recipe = (id: string, key: MealKey, name: string, ingredients: [string, number][], steps: string[], minutes: number, advice: string): DiabeticRecipe => ({
  id, key, name, ingredients: ingredients.map(([foodId, grams]) => ({ foodId, grams })), steps, minutes, advice,
});

// Toutes les masses sont des poids comestibles prêts à consommer, sauf l'avoine (sèche).
// Pas de nouveaux chiffres nutritionnels : calcul par le moteur commun à partir de la base locale.
export const diabeticRecipes: DiabeticRecipe[] = [
  recipe("pdj-1", "petit-dejeuner", "Tartines complètes, œuf et tomate", [["pain-complet",60],["oeuf",100],["tomate",100],["huile-olive",3]], ["Faites cuire 2 œufs, puis écalez-les (environ 100 g comestibles).", "Servez avec le pain complet et la tomate en tranches, arrosée d’huile d’olive."], 15, "Le pain apporte les glucides ; les œufs, les protéines. Eau, thé ou café sans sucre."),
  recipe("dej-1", "dejeuner", "Merlan, quinoa et haricots verts", [["poisson-blanc",150],["quinoa",180],["haricots-verts",250],["huile-olive",15]], ["Cuisez le poisson au four ou à la vapeur sans autre matière grasse ; pesez 150 g cuits.", "Cuisez le quinoa et les haricots verts ; pesez les portions cuites. Servez avec l’huile d’olive."], 30, "Gardez la portion de quinoa mesurée. Les haricots verts occupent environ la moitié de l’assiette."),
  recipe("col-1", "collation", "Pomme entière et amandes", [["pomme",150],["amande",15]], ["Lavez la pomme et pesez la portion comestible.", "Mangez-la entière avec les amandes non salées, sans jus ni sucre ajouté."], 5, "Facultative selon la faim et le traitement. Le fruit entier conserve ses fibres."),
  recipe("din-1", "diner", "Velouté de courgettes, poulet et tartine", [["courgette",300],["poulet",100],["pain-complet",65],["huile-olive",15]], ["Cuisez les courgettes dans l’eau ; pesez 300 g cuits et mixez avec un peu d’eau de cuisson.", "Cuisez le poulet, pesez 100 g cuits et émincez-le. Servez avec le velouté, le pain et l’huile mesurée."], 30, "La soupe seule ne suffit pas : le poulet et le pain complètent ce dîner."),
  recipe("pdj-2", "petit-dejeuner", "Bol de yaourt, avoine, fraises et noix", [["yaourt-nature",200],["flocons-avoine",45],["fraise",100],["noix",15]], ["Mélangez le yaourt nature sans sucre ajouté avec les flocons d’avoine pesés secs.", "Ajoutez les fraises coupées et les noix. Laissez l’avoine s’hydrater quelques minutes."], 10, "Évitez les yaourts sucrés et le miel ajouté ; l’avoine apporte des fibres."),
  recipe("dej-2", "dejeuner", "Couscous de poulet aux pois chiches", [["poulet",110],["couscous",130],["pois-chiches",70],["courgette",150],["carotte",100],["huile-olive",12]], ["Cuisez le poulet et les courgettes en bouillon avec de l’eau et des épices non salées. Pesez les portions cuites.", "Préparez la semoule sans matière grasse supplémentaire. Ajoutez les pois chiches cuits, l’huile mesurée et la carotte crue râpée à côté."], 40, "Semoule et pois chiches apportent tous deux des glucides : leur portion totale compte."),
  recipe("col-2", "collation", "Yaourt nature et noix", [["yaourt-nature",125],["noix",18]], ["Versez le yaourt nature sans sucre ajouté dans un bol.", "Ajoutez les noix non salées."], 5, "À prendre seulement si utile ; ne remplace pas la conduite à tenir en cas d’hypoglycémie."),
  recipe("din-2", "diner", "Omelette aux épinards et pain complet", [["oeuf",100],["epinard",200],["tomate",150],["pain-complet",65],["huile-olive",12]], ["Faites cuire les épinards, puis égouttez-les. Préparez une omelette avec 2 œufs et une partie de l’huile (100 g d’œuf cuit environ).", "Servez avec les tomates, le pain complet et le reste de l’huile, sans en ajouter."], 20, "La portion de pain reste utile ; adaptez-la sans supprimer systématiquement les féculents."),
  recipe("pdj-3", "petit-dejeuner", "Fromage blanc, tartine et avocat", [["fromage-blanc",150],["pain-complet",70],["avocat",60],["tomate",100]], ["Étalez l’avocat sur le pain complet et ajoutez la tomate.", "Accompagnez de fromage blanc nature sans sucre ajouté."], 10, "L’avocat apporte des matières grasses : pas besoin d’ajouter de beurre."),
  recipe("dej-3", "dejeuner", "Salade de sardines et pommes de terre", [["sardine",100],["pomme-de-terre",200],["salade-verte",100],["tomate",150],["huile-olive",8]], ["Cuisez les pommes de terre à l’eau ; pesez 200 g cuits.", "Égouttez les sardines à l’huile. Mélangez-les aux pommes de terre, à la salade et aux tomates, avec l’huile mesurée."], 25, "Les sardines de cette estimation sont à l’huile et égouttées ; choisissez une version moins salée si nécessaire."),
  recipe("col-3", "collation", "Orange entière et amandes", [["orange",180],["amande",15]], ["Épluchez l’orange, pesez la partie comestible et gardez les quartiers entiers.", "Accompagnez d’amandes non salées."], 5, "Préférez les quartiers à un jus, même pressé à la maison."),
  recipe("din-3", "diner", "Chorba de lentilles et poulet", [["lentilles",160],["poulet",80],["courgette",200],["tomate",100],["pain-complet",35],["huile-olive",10]], ["Préparez un bouillon d’eau et de tomate, puis ajoutez les courgettes et le poulet. Pesez les portions cuites.", "Ajoutez les lentilles déjà cuites et l’huile. Servez avec le pain complet mesuré."], 35, "Les lentilles apportent des glucides et des protéines ; inutile d’ajouter des vermicelles à ce menu."),
  recipe("pdj-4", "petit-dejeuner", "Porridge au lait et à la pomme", [["flocons-avoine",45],["lait-demi-ecreme",200],["pomme",100],["amande",15]], ["Faites cuire doucement les flocons dans le lait, sans sucre ajouté.", "Ajoutez la pomme coupée et les amandes ; de la cannelle non sucrée est facultative."], 15, "Pesez l’avoine sèche. Ne sucrez pas le porridge : la pomme apporte sa saveur."),
  recipe("dej-4", "dejeuner", "Bœuf maigre, quinoa et brocoli", [["boeuf",120],["quinoa",150],["brocoli",250],["huile-olive",10]], ["Grillez le steak sans huile supplémentaire et pesez 120 g cuits.", "Cuisez le quinoa et le brocoli ; servez les portions cuites avec l’huile d’olive mesurée."], 30, "Variez les protéines au fil de la semaine ; la viande rouge n’est pas nécessaire chaque jour."),
  recipe("col-4", "collation", "Fromage blanc et fraises aux noix", [["fromage-blanc",150],["fraise",100],["noix",12]], ["Lavez et coupez les fraises.", "Ajoutez-les au fromage blanc nature avec les noix concassées, sans sucre ajouté."], 5, "Cette collation est optionnelle ; ses glucides doivent être pris en compte si vous adaptez l’insuline."),
  recipe("din-4", "diner", "Salade tiède de pois chiches et œuf", [["pois-chiches",150],["oeuf",50],["tomate",150],["salade-verte",100],["pain-complet",30],["huile-olive",10]], ["Cuisez un œuf dur et préparez les pois chiches cuits égouttés.", "Mélangez avec la tomate et la salade, ajoutez l’huile et servez avec le pain pesé."], 15, "Pois chiches et pain sont comptés ensemble parmi les sources de glucides."),
  recipe("pdj-5", "petit-dejeuner", "Tartines au fromage blanc, noix et orange", [["pain-complet",60],["fromage-blanc",150],["noix",15],["orange",100]], ["Étalez le fromage blanc nature sur le pain complet.", "Ajoutez les noix et servez l’orange en quartiers à côté."], 10, "Fruit entier et produit laitier nature : aucune boisson sucrée n’est nécessaire."),
  recipe("dej-5", "dejeuner", "Chakhchoukha revisitée au poulet", [["pain-complet",85],["poulet",120],["pois-chiches",50],["courgette",200],["tomate",150],["huile-olive",12]], ["Préparez une sauce d’eau, tomate, courgettes et épices non salées. Ajoutez le poulet cuit et les pois chiches cuits.", "Déchirez le pain complet dans l’assiette et nappez de sauce. Ajoutez l’huile mesurée, sans matière grasse supplémentaire."], 35, "Version au pain complet plutôt qu’à la galette traditionnelle : pesez le pain et les pois chiches."),
  recipe("col-5", "collation", "Pomme et yaourt nature", [["pomme",150],["yaourt-nature",125],["amande",8]], ["Lavez la pomme et coupez-la si souhaité.", "Servez avec le yaourt nature et les amandes non salées."], 5, "Selon les besoins seulement. Le yaourt est sans sucre ajouté."),
  recipe("din-5", "diner", "Merlan au four, légumes et semoule", [["poisson-blanc",140],["couscous",140],["brocoli",200],["tomate",100],["huile-olive",15]], ["Cuisez le poisson au four et le brocoli à la vapeur.", "Préparez la semoule sans ajout de gras ; servez les portions cuites, la tomate et l’huile pesée."], 30, "Choisissez si possible une semoule complète ; les chiffres affichés utilisent la semoule cuite de la base locale."),
  recipe("pdj-6", "petit-dejeuner", "Œuf dur, pain complet et avocat", [["oeuf",50],["pain-complet",70],["avocat",50],["fromage-blanc",80],["tomate",100]], ["Cuisez un œuf dur, pesez environ 50 g comestibles.", "Servez avec le pain, l’avocat et les tomates ; accompagnez de fromage blanc nature."], 15, "Associez le pain aux protéines et aux fibres ; gardez une portion modérée d’avocat."),
  recipe("dej-6", "dejeuner", "Lentilles au poulet et légumes", [["lentilles",180],["poulet",100],["carotte",100],["courgette",200],["pain-complet",30],["huile-olive",12]], ["Cuisez les lentilles et le poulet séparément, puis pesez les portions cuites.", "Servez avec les courgettes cuites, la carotte crue râpée, le pain et l’huile d’olive."], 35, "Les légumineuses ne sont pas à volonté : leur quantité reste adaptée au repas."),
  recipe("col-6", "collation", "Banane en petite portion et noix", [["banane",80],["noix",18],["yaourt-nature",80]], ["Pesez 80 g de banane épluchée.", "Accompagnez de noix non salées et de yaourt nature."], 5, "La banane n’est pas interdite ; la portion et la réponse glycémique personnelle comptent."),
  recipe("din-6", "diner", "Soupe de brocoli, œufs et tartine", [["brocoli",250],["oeuf",100],["pain-complet",60],["huile-olive",12]], ["Mixez le brocoli cuit avec un peu d’eau de cuisson, sans crème ajoutée.", "Préparez 2 œufs durs. Servez avec la soupe, le pain et l’huile mesurée."], 25, "Pain et œufs rendent cette soupe nutritionnellement plus complète."),
  recipe("pdj-7", "petit-dejeuner", "Yaourt à l’avoine, orange et amandes", [["yaourt-nature",200],["flocons-avoine",45],["orange",120],["amande",15]], ["Mélangez le yaourt nature et l’avoine pesée sèche.", "Ajoutez l’orange en quartiers et les amandes, sans sucre ni miel."], 10, "L’orange se mange entière : le jus n’apporte pas la même satiété."),
  recipe("dej-7", "dejeuner", "Saumon, pommes de terre et légumes verts", [["saumon",130],["pomme-de-terre",180],["haricots-verts",250],["huile-olive",8]], ["Cuisez le saumon au four sans graisse ajoutée, et les pommes de terre à l’eau.", "Préparez les haricots verts ; pesez toutes les portions cuites et ajoutez l’huile mesurée."], 30, "Le saumon contient déjà des lipides : limitez les sauces grasses ajoutées."),
  recipe("col-7", "collation", "Fraises, yaourt et amandes", [["fraise",150],["yaourt-nature",125],["amande",15]], ["Lavez les fraises et coupez-les.", "Mélangez avec le yaourt nature et les amandes non salées."], 5, "Une proposition facultative, sans sucre ajouté ni coulis sucré."),
  recipe("din-7", "diner", "Poêlée de pois chiches, courgettes et dinde", [["pois-chiches",140],["dinde",80],["courgette",250],["tomate",100],["pain-complet",25],["huile-olive",12]], ["Faites cuire les courgettes et les tomates à couvert avec un peu d’eau.", "Ajoutez les pois chiches et la dinde cuits, puis l’huile mesurée. Servez avec le pain complet pesé."], 25, "Gardez les légumes généreux et les féculents mesurés, même pour un dîner léger."),
];

export const diabeticWeek: string[][] = Array.from({ length: 7 }, (_, i) => [`pdj-${i+1}`, `dej-${i+1}`, `col-${i+1}`, `din-${i+1}`]);
export function findDiabeticRecipe(id: string): DiabeticRecipe {
  const r = diabeticRecipes.find((v) => v.id === id);
  if (!r) throw new Error(`Recette inconnue : ${id}`);
  return r;
}
export function recipeItems(r: DiabeticRecipe): MenuItem[] {
  return r.ingredients.map((i, index) => ({ uid: `${r.id}-${index}`, foodId: i.foodId, role: "glucide", grammes: i.grams, min: i.grams, max: i.grams }));
}
export const recipeNutrition = (r: DiabeticRecipe) => somme(recipeItems(r));
export function programDay(ids: string[], day: number): DayMenu {
  return { jour: `Jour ${day + 1}`, meals: ids.map((id) => { const r = findDiabeticRecipe(id); return { key: r.key, titre: r.name, items: recipeItems(r) }; }) };
}
export const dayNutrition = (ids: string[], day: number) => totalJour(programDay(ids, day));
export const ingredientLabel = (i: DiabeticRecipe["ingredients"][number]) => `${getFood(i.foodId)?.name ?? i.foodId} : ${i.grams} g`;

// Comparaison au repas initial, pas au dernier remplacement, pour éviter une dérive successive.
export function equivalentRecipes(originalId: string): DiabeticRecipe[] {
  const original = findDiabeticRecipe(originalId);
  const t = recipeNutrition(original);
  return diabeticRecipes.filter((r) => {
    if (r.key !== original.key || r.id === original.id) return false;
    const v = recipeNutrition(r);
    return Math.abs(v.kcal - t.kcal) <= t.kcal * 0.20 && Math.abs(v.glucides - t.glucides) <= 10;
  });
}
export const diabetesSafety = [
  "Exemples généraux pour adultes avec diabète de type 2, pas un traitement ni une prescription. Cette suggestion doit être adaptée au contexte médical individuel.",
  "Les quantités dépendent des besoins énergétiques, du poids, de l’activité physique, du traitement et des glycémies. Aucune glycémie normale ni absence d’hyperglycémie n’est garantie.",
  "Insuffisance rénale chronique, dénutrition, grossesse ou autres besoins particuliers : ces menus ne s’appliquent pas automatiquement ; une adaptation par l’équipe soignante est nécessaire.",
  "Sous insuline ou sulfamides hypoglycémiants, coordonnez horaires et glucides avec le traitement pour prévenir l’hypoglycémie. Ne modifiez pas vos doses seul et suivez votre protocole de resucrage en cas d’hypoglycémie.",
];
export const diabetesTips = [
  "Préférer le fruit entier au jus de fruits.",
  "Ne pas supprimer systématiquement les féculents : adapter quantité et qualité.",
  "Privilégier les aliments riches en fibres : légumes, légumineuses et céréales complètes.",
  "Éviter les boissons sucrées ; boire de l’eau, du thé ou du café sans sucre.",
  "Limiter les produits ultra-transformés, les sucres ajoutés et les sauces sucrées.",
  "Associer les glucides à des protéines, des fibres et des matières grasses de bonne qualité aide à modérer la réponse glycémique, sans garantir une glycémie normale.",
];
export const portionNote = "Quantités indicatives par personne. Poids comestibles prêts à consommer (céréales, légumineuses, viandes et poissons cuits ; sardines à l’huile égouttées), sauf flocons d’avoine pesés secs. Huile comprise dans le calcul ; aucun ajout de sucre, beurre ou crème. Eau et épices non sucrées facultatives.";
export const sourceNote = "Estimations à partir de la base alimentaire locale NutriSanté, ordres de grandeur à valider avec CIQUAL/USDA. Les marques et modes de cuisson peuvent modifier les valeurs. Ce programme n’est pas une cible calorique personnalisée.";
