import type { Per100g, SourceId } from "@/lib/nutritionSources";
export type SnackIngredientRecord = { id: string; nom: string; source: SourceId; ndb?: string; description: string; per100g: Per100g; carbohydrateByDifference?: number; energyUSDA?: number; lactose: boolean; vegetarian: boolean };
/** Extrait réel de USDA SR Legacy (avril 2018), téléchargé le 1 décembre 2026. Quantités pour 100 g de partie comestible. */
export const snackIngredients: Record<string, SnackIngredientRecord> = {
  "brocoli": {
    "id": "brocoli",
    "nom": "Brocoli cru",
    "source": "usda",
    "ndb": "11090",
    "description": "Broccoli, raw",
    "per100g": {
      "proteines": 2.82,
      "lipides": 0.37,
      "fibres": 2.6,
      "sodium": 33.0,
      "potassium": 316.0,
      "phosphore": 66.0,
      "glucides": 4.04
    },
    "carbohydrateByDifference": 6.64,
    "energyUSDA": 34.0,
    "lactose": false,
    "vegetarian": true
  },
  "banane": {
    "id": "banane",
    "nom": "Banane crue, chair",
    "source": "usda",
    "ndb": "09040",
    "description": "Bananas, raw",
    "per100g": {
      "proteines": 1.09,
      "lipides": 0.33,
      "fibres": 2.6,
      "sodium": 1.0,
      "potassium": 358.0,
      "phosphore": 22.0,
      "glucides": 20.24
    },
    "carbohydrateByDifference": 22.84,
    "energyUSDA": 89.0,
    "lactose": false,
    "vegetarian": true
  },
  "avoine": {
    "id": "avoine",
    "nom": "Flocons d’avoine secs",
    "source": "usda",
    "ndb": "08120",
    "description": "Cereals, oats, regular and quick, not fortified, dry",
    "per100g": {
      "proteines": 13.15,
      "lipides": 6.52,
      "fibres": 10.1,
      "sodium": 6.0,
      "potassium": 362.0,
      "phosphore": 410.0,
      "glucides": 57.6
    },
    "carbohydrateByDifference": 67.7,
    "energyUSDA": 379.0,
    "lactose": false,
    "vegetarian": true
  },
  "yaourt": {
    "id": "yaourt",
    "nom": "Yaourt nature au lait partiellement écrémé",
    "source": "usda",
    "ndb": "01117",
    "description": "Yogurt, plain, low fat",
    "per100g": {
      "proteines": 5.25,
      "lipides": 1.55,
      "fibres": 0.0,
      "sodium": 70.0,
      "potassium": 234.0,
      "phosphore": 144.0,
      "glucides": 7.04
    },
    "carbohydrateByDifference": 7.04,
    "energyUSDA": 63.0,
    "lactose": true,
    "vegetarian": true
  },
  "fraise": {
    "id": "fraise",
    "nom": "Fraise crue",
    "source": "usda",
    "ndb": "09316",
    "description": "Strawberries, raw",
    "per100g": {
      "proteines": 0.67,
      "lipides": 0.3,
      "fibres": 2.0,
      "sodium": 1.0,
      "potassium": 153.0,
      "phosphore": 24.0,
      "glucides": 5.68
    },
    "carbohydrateByDifference": 7.68,
    "energyUSDA": 32.0,
    "lactose": false,
    "vegetarian": true
  },
  "framboise": {
    "id": "framboise",
    "nom": "Framboise crue",
    "source": "usda",
    "ndb": "09302",
    "description": "Raspberries, raw",
    "per100g": {
      "proteines": 1.2,
      "lipides": 0.65,
      "fibres": 6.5,
      "sodium": 1.0,
      "potassium": 151.0,
      "phosphore": 29.0,
      "glucides": 5.44
    },
    "carbohydrateByDifference": 11.94,
    "energyUSDA": 52.0,
    "lactose": false,
    "vegetarian": true
  },
  "myrtille": {
    "id": "myrtille",
    "nom": "Myrtille crue",
    "source": "usda",
    "ndb": "09050",
    "description": "Blueberries, raw",
    "per100g": {
      "proteines": 0.74,
      "lipides": 0.33,
      "fibres": 2.4,
      "sodium": 1.0,
      "potassium": 77.0,
      "phosphore": 12.0,
      "glucides": 12.09
    },
    "carbohydrateByDifference": 14.49,
    "energyUSDA": 57.0,
    "lactose": false,
    "vegetarian": true
  },
  "chia": {
    "id": "chia",
    "nom": "Graines de chia sèches",
    "source": "usda",
    "ndb": "12006",
    "description": "Seeds, chia seeds, dried",
    "per100g": {
      "proteines": 16.54,
      "lipides": 30.74,
      "fibres": 34.4,
      "sodium": 16.0,
      "potassium": 407.0,
      "phosphore": 860.0,
      "glucides": 7.72
    },
    "carbohydrateByDifference": 42.12,
    "energyUSDA": 486.0,
    "lactose": false,
    "vegetarian": true
  },
  "datte": {
    "id": "datte",
    "nom": "Dattes Medjool dénoyautées",
    "source": "usda",
    "ndb": "09421",
    "description": "Dates, medjool",
    "per100g": {
      "proteines": 1.81,
      "lipides": 0.15,
      "fibres": 6.7,
      "sodium": 1.0,
      "potassium": 696.0,
      "phosphore": 62.0,
      "glucides": 68.27
    },
    "carbohydrateByDifference": 74.97,
    "energyUSDA": 277.0,
    "lactose": false,
    "vegetarian": true
  },
  "cacahuete": {
    "id": "cacahuete",
    "nom": "Purée de cacahuète lisse sans sel",
    "source": "usda",
    "ndb": "16398",
    "description": "Peanut butter, smooth style, without salt",
    "per100g": {
      "proteines": 22.21,
      "lipides": 51.36,
      "fibres": 5.0,
      "sodium": 17.0,
      "potassium": 558.0,
      "phosphore": 335.0,
      "glucides": 17.31
    },
    "carbohydrateByDifference": 22.31,
    "energyUSDA": 598.0,
    "lactose": false,
    "vegetarian": true
  },
  "lait": {
    "id": "lait",
    "nom": "Lait à 2 % de matières grasses",
    "source": "usda",
    "ndb": "01079",
    "description": "Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D",
    "per100g": {
      "proteines": 3.3,
      "lipides": 1.98,
      "fibres": 0.0,
      "sodium": 47.0,
      "potassium": 140.0,
      "phosphore": 92.0,
      "glucides": 4.8
    },
    "carbohydrateByDifference": 4.8,
    "energyUSDA": 50.0,
    "lactose": true,
    "vegetarian": true
  },
  "pomme": {
    "id": "pomme",
    "nom": "Pomme crue avec peau, sans trognon",
    "source": "usda",
    "ndb": "09003",
    "description": "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)",
    "per100g": {
      "proteines": 0.26,
      "lipides": 0.17,
      "fibres": 2.4,
      "sodium": 1.0,
      "potassium": 107.0,
      "phosphore": 11.0,
      "glucides": 11.41
    },
    "carbohydrateByDifference": 13.81,
    "energyUSDA": 52.0,
    "lactose": false,
    "vegetarian": true
  },
  "poire": {
    "id": "poire",
    "nom": "Poire crue, sans trognon",
    "source": "usda",
    "ndb": "09252",
    "description": "Pears, raw",
    "per100g": {
      "proteines": 0.36,
      "lipides": 0.14,
      "fibres": 3.1,
      "sodium": 1.0,
      "potassium": 116.0,
      "phosphore": 12.0,
      "glucides": 12.13
    },
    "carbohydrateByDifference": 15.23,
    "energyUSDA": 57.0,
    "lactose": false,
    "vegetarian": true
  },
  "noix": {
    "id": "noix",
    "nom": "Noix, cerneaux",
    "source": "usda",
    "ndb": "12155",
    "description": "Nuts, walnuts, english",
    "per100g": {
      "proteines": 15.23,
      "lipides": 65.21,
      "fibres": 6.7,
      "sodium": 2.0,
      "potassium": 441.0,
      "phosphore": 346.0,
      "glucides": 7.01
    },
    "carbohydrateByDifference": 13.71,
    "energyUSDA": 654.0,
    "lactose": false,
    "vegetarian": true
  },
  "amande": {
    "id": "amande",
    "nom": "Amandes non salées",
    "source": "usda",
    "ndb": "12061",
    "description": "Nuts, almonds",
    "per100g": {
      "proteines": 21.15,
      "lipides": 49.93,
      "fibres": 12.5,
      "sodium": 1.0,
      "potassium": 733.0,
      "phosphore": 481.0,
      "glucides": 9.05
    },
    "carbohydrateByDifference": 21.55,
    "energyUSDA": 579.0,
    "lactose": false,
    "vegetarian": true
  },
  "cannelle": {
    "id": "cannelle",
    "nom": "Cannelle moulue",
    "source": "usda",
    "ndb": "02010",
    "description": "Spices, cinnamon, ground",
    "per100g": {
      "proteines": 3.99,
      "lipides": 1.24,
      "fibres": 53.1,
      "sodium": 10.0,
      "potassium": 431.0,
      "phosphore": 64.0,
      "glucides": 27.49
    },
    "carbohydrateByDifference": 80.59,
    "energyUSDA": 247.0,
    "lactose": false,
    "vegetarian": true
  },
  "oeuf": {
    "id": "oeuf",
    "nom": "Œuf cru, sans coquille",
    "source": "usda",
    "ndb": "01123",
    "description": "Egg, whole, raw, fresh",
    "per100g": {
      "proteines": 12.56,
      "lipides": 9.51,
      "fibres": 0.0,
      "sodium": 142.0,
      "potassium": 138.0,
      "phosphore": 198.0,
      "glucides": 0.72
    },
    "carbohydrateByDifference": 0.72,
    "energyUSDA": 143.0,
    "lactose": false,
    "vegetarian": true
  },
  "oeuf-dur": {
    "id": "oeuf-dur",
    "nom": "Œuf dur, sans coquille",
    "source": "usda",
    "ndb": "01129",
    "description": "Egg, whole, cooked, hard-boiled",
    "per100g": {
      "proteines": 12.58,
      "lipides": 10.61,
      "fibres": 0.0,
      "sodium": 124.0,
      "potassium": 126.0,
      "phosphore": 172.0,
      "glucides": 1.12
    },
    "carbohydrateByDifference": 1.12,
    "energyUSDA": 155.0,
    "lactose": false,
    "vegetarian": true
  },
  "huile": {
    "id": "huile",
    "nom": "Huile d’olive",
    "source": "usda",
    "ndb": "04053",
    "description": "Oil, olive, salad or cooking",
    "per100g": {
      "proteines": 0.0,
      "lipides": 100.0,
      "fibres": 0.0,
      "sodium": 2.0,
      "potassium": 1.0,
      "phosphore": 0.0,
      "glucides": 0
    },
    "carbohydrateByDifference": 0.0,
    "energyUSDA": 884.0,
    "lactose": false,
    "vegetarian": true
  },
  "carotte": {
    "id": "carotte",
    "nom": "Carotte crue",
    "source": "usda",
    "ndb": "11124",
    "description": "Carrots, raw",
    "per100g": {
      "proteines": 0.93,
      "lipides": 0.24,
      "fibres": 2.8,
      "sodium": 69.0,
      "potassium": 320.0,
      "phosphore": 35.0,
      "glucides": 6.78
    },
    "carbohydrateByDifference": 9.58,
    "energyUSDA": 41.0,
    "lactose": false,
    "vegetarian": true
  },
  "courgette": {
    "id": "courgette",
    "nom": "Courgette crue avec peau",
    "source": "usda",
    "ndb": "11477",
    "description": "Squash, summer, zucchini, includes skin, raw",
    "per100g": {
      "proteines": 1.21,
      "lipides": 0.32,
      "fibres": 1.0,
      "sodium": 8.0,
      "potassium": 261.0,
      "phosphore": 38.0,
      "glucides": 2.11
    },
    "carbohydrateByDifference": 3.11,
    "energyUSDA": 17.0,
    "lactose": false,
    "vegetarian": true
  },
  "pain": {
    "id": "pain",
    "nom": "Pain complet",
    "source": "usda",
    "ndb": "18075",
    "description": "Bread, whole-wheat, commercially prepared",
    "per100g": {
      "proteines": 12.45,
      "lipides": 3.5,
      "fibres": 6.0,
      "sodium": 455.0,
      "potassium": 254.0,
      "phosphore": 212.0,
      "glucides": 36.71
    },
    "carbohydrateByDifference": 42.71,
    "energyUSDA": 252.0,
    "lactose": false,
    "vegetarian": true
  },
  "avocat": {
    "id": "avocat",
    "nom": "Avocat cru, chair",
    "source": "usda",
    "ndb": "09037",
    "description": "Avocados, raw, all commercial varieties",
    "per100g": {
      "proteines": 2.0,
      "lipides": 14.66,
      "fibres": 6.7,
      "sodium": 7.0,
      "potassium": 485.0,
      "phosphore": 52.0,
      "glucides": 1.83
    },
    "carbohydrateByDifference": 8.53,
    "energyUSDA": 160.0,
    "lactose": false,
    "vegetarian": true
  },
  "pois-chiche": {
    "id": "pois-chiche",
    "nom": "Pois chiches cuits sans sel, égouttés",
    "source": "usda",
    "ndb": "16057",
    "description": "Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt",
    "per100g": {
      "proteines": 8.86,
      "lipides": 2.59,
      "fibres": 7.6,
      "sodium": 7.0,
      "potassium": 291.0,
      "phosphore": 168.0,
      "glucides": 19.82
    },
    "carbohydrateByDifference": 27.42,
    "energyUSDA": 164.0,
    "lactose": false,
    "vegetarian": true
  },
  "tahini": {
    "id": "tahini",
    "nom": "Tahini de graines grillées",
    "source": "usda",
    "ndb": "12166",
    "description": "Seeds, sesame butter, tahini, from roasted and toasted kernels (most common type)",
    "per100g": {
      "proteines": 17.0,
      "lipides": 53.76,
      "fibres": 9.3,
      "sodium": 115.0,
      "potassium": 414.0,
      "phosphore": 732.0,
      "glucides": 11.89
    },
    "carbohydrateByDifference": 21.19,
    "energyUSDA": 595.0,
    "lactose": false,
    "vegetarian": true
  },
  "citron": {
    "id": "citron",
    "nom": "Jus de citron cru",
    "source": "usda",
    "ndb": "09152",
    "description": "Lemon juice, raw",
    "per100g": {
      "proteines": 0.35,
      "lipides": 0.24,
      "fibres": 0.3,
      "sodium": 1.0,
      "potassium": 103.0,
      "phosphore": 8.0,
      "glucides": 6.6
    },
    "carbohydrateByDifference": 6.9,
    "energyUSDA": 22.0,
    "lactose": false,
    "vegetarian": true
  },
  "concombre": {
    "id": "concombre",
    "nom": "Concombre cru avec peau",
    "source": "usda",
    "ndb": "11205",
    "description": "Cucumber, with peel, raw",
    "per100g": {
      "proteines": 0.65,
      "lipides": 0.11,
      "fibres": 0.5,
      "sodium": 2.0,
      "potassium": 147.0,
      "phosphore": 24.0,
      "glucides": 3.13
    },
    "carbohydrateByDifference": 3.63,
    "energyUSDA": 15.0,
    "lactose": false,
    "vegetarian": true
  },
  "tomate": {
    "id": "tomate",
    "nom": "Tomate rouge crue",
    "source": "usda",
    "ndb": "11529",
    "description": "Tomatoes, red, ripe, raw, year round average",
    "per100g": {
      "proteines": 0.88,
      "lipides": 0.2,
      "fibres": 1.2,
      "sodium": 5.0,
      "potassium": 237.0,
      "phosphore": 24.0,
      "glucides": 2.69
    },
    "carbohydrateByDifference": 3.89,
    "energyUSDA": 18.0,
    "lactose": false,
    "vegetarian": true
  },
  "poulet": {
    "id": "poulet",
    "nom": "Blanc de poulet cuit, sans peau",
    "source": "usda",
    "ndb": "05064",
    "description": "Chicken, broilers or fryers, breast, meat only, cooked, roasted",
    "per100g": {
      "proteines": 31.02,
      "lipides": 3.57,
      "fibres": 0.0,
      "sodium": 74.0,
      "potassium": 256.0,
      "phosphore": 228.0,
      "glucides": 0
    },
    "carbohydrateByDifference": 0.0,
    "energyUSDA": 165.0,
    "lactose": false,
    "vegetarian": false
  },
  "thon": {
    "id": "thon",
    "nom": "Thon au naturel sans sel, égoutté",
    "source": "usda",
    "ndb": "15184",
    "description": "Fish, tuna, light, canned in water, without salt, drained solids",
    "per100g": {
      "proteines": 25.51,
      "lipides": 0.82,
      "fibres": 0.0,
      "sodium": 50.0,
      "potassium": 237.0,
      "phosphore": 163.0,
      "glucides": 0
    },
    "carbohydrateByDifference": 0.0,
    "energyUSDA": 116.0,
    "lactose": false,
    "vegetarian": false
  },
  "fromage-frais": {
    "id": "fromage-frais",
    "nom": "Fromage frais à tartiner",
    "source": "usda",
    "ndb": "01017",
    "description": "Cheese, cream",
    "per100g": {
      "proteines": 6.15,
      "lipides": 34.44,
      "fibres": 0.0,
      "sodium": 314.0,
      "potassium": 132.0,
      "phosphore": 107.0,
      "glucides": 5.52
    },
    "carbohydrateByDifference": 5.52,
    "energyUSDA": 350.0,
    "lactose": true,
    "vegetarian": true
  },
  "persil": {
    "id": "persil",
    "nom": "Persil frais",
    "source": "usda",
    "ndb": "11297",
    "description": "Parsley, fresh",
    "per100g": {
      "proteines": 2.97,
      "lipides": 0.79,
      "fibres": 3.3,
      "sodium": 56.0,
      "potassium": 554.0,
      "phosphore": 58.0,
      "glucides": 3.03
    },
    "carbohydrateByDifference": 6.33,
    "energyUSDA": 36.0,
    "lactose": false,
    "vegetarian": true
  },
  "epinard": {
    "id": "epinard",
    "nom": "Épinard cru",
    "source": "usda",
    "ndb": "11457",
    "description": "Spinach, raw",
    "per100g": {
      "proteines": 2.86,
      "lipides": 0.39,
      "fibres": 2.2,
      "sodium": 79.0,
      "potassium": 558.0,
      "phosphore": 49.0,
      "glucides": 1.43
    },
    "carbohydrateByDifference": 3.63,
    "energyUSDA": 23.0,
    "lactose": false,
    "vegetarian": true
  },
  "champignon": {
    "id": "champignon",
    "nom": "Champignon de Paris cru",
    "source": "usda",
    "ndb": "11260",
    "description": "Mushrooms, white, raw",
    "per100g": {
      "proteines": 3.09,
      "lipides": 0.34,
      "fibres": 1.0,
      "sodium": 5.0,
      "potassium": 318.0,
      "phosphore": 86.0,
      "glucides": 2.26
    },
    "carbohydrateByDifference": 3.26,
    "energyUSDA": 22.0,
    "lactose": false,
    "vegetarian": true
  },
  "salade": {
    "id": "salade",
    "nom": "Laitue crue",
    "source": "usda",
    "ndb": "11253",
    "description": "Lettuce, green leaf, raw",
    "per100g": {
      "proteines": 1.36,
      "lipides": 0.15,
      "fibres": 1.3,
      "sodium": 28.0,
      "potassium": 194.0,
      "phosphore": 29.0,
      "glucides": 1.57
    },
    "carbohydrateByDifference": 2.87,
    "energyUSDA": 15.0,
    "lactose": false,
    "vegetarian": true
  },
  "radis": {
    "id": "radis",
    "nom": "Radis cru",
    "source": "usda",
    "ndb": "11429",
    "description": "Radishes, raw",
    "per100g": {
      "proteines": 0.68,
      "lipides": 0.1,
      "fibres": 1.6,
      "sodium": 39.0,
      "potassium": 233.0,
      "phosphore": 20.0,
      "glucides": 1.8
    },
    "carbohydrateByDifference": 3.4,
    "energyUSDA": 16.0,
    "lactose": false,
    "vegetarian": true
  },
  "poivron": {
    "id": "poivron",
    "nom": "Poivron rouge cru",
    "source": "usda",
    "ndb": "11821",
    "description": "Peppers, sweet, red, raw",
    "per100g": {
      "proteines": 0.99,
      "lipides": 0.3,
      "fibres": 2.1,
      "sodium": 4.0,
      "potassium": 211.0,
      "phosphore": 26.0,
      "glucides": 3.93
    },
    "carbohydrateByDifference": 6.03,
    "energyUSDA": 26.0,
    "lactose": false,
    "vegetarian": true
  },
  "farine": {
    "id": "farine",
    "nom": "Farine de blé complète",
    "source": "usda",
    "ndb": "20080",
    "description": "Wheat flour, whole-grain (Includes foods for USDA's Food Distribution Program)",
    "per100g": {
      "proteines": 13.21,
      "lipides": 2.5,
      "fibres": 10.7,
      "sodium": 2.0,
      "potassium": 363.0,
      "phosphore": 357.0,
      "glucides": 61.27
    },
    "carbohydrateByDifference": 71.97,
    "energyUSDA": 340.0,
    "lactose": false,
    "vegetarian": true
  },
  "levure": {
    "id": "levure",
    "nom": "Levure chimique aux phosphates",
    "source": "usda",
    "ndb": "18370",
    "description": "Leavening agents, baking powder, double-acting, straight phosphate",
    "per100g": {
      "proteines": 0.1,
      "lipides": 0.0,
      "fibres": 0.2,
      "sodium": 7893.0,
      "potassium": 5.0,
      "phosphore": 9918.0,
      "glucides": 23.9
    },
    "carbohydrateByDifference": 24.1,
    "energyUSDA": 51.0,
    "lactose": false,
    "vegetarian": true
  },
  "eau": {
    "id": "eau",
    "nom": "Eau potable",
    "source": "usda",
    "ndb": "14411",
    "description": "Beverages, water, tap, drinking",
    "per100g": {
      "proteines": 0.0,
      "lipides": 0.0,
      "fibres": 0.0,
      "sodium": 4.0,
      "potassium": 0.0,
      "phosphore": 0.0,
      "glucides": 0
    },
    "carbohydrateByDifference": 0.0,
    "energyUSDA": 0.0,
    "lactose": false,
    "vegetarian": true
  },
  "orange": {
    "id": "orange",
    "nom": "Orange crue, chair",
    "source": "usda",
    "ndb": "09200",
    "description": "Oranges, raw, all commercial varieties",
    "per100g": {
      "proteines": 0.94,
      "lipides": 0.12,
      "fibres": 2.4,
      "sodium": 0.0,
      "potassium": 181.0,
      "phosphore": 14.0,
      "glucides": 9.35
    },
    "carbohydrateByDifference": 11.75,
    "energyUSDA": 47.0,
    "lactose": false,
    "vegetarian": true
  },
  "kiwi": {
    "id": "kiwi",
    "nom": "Kiwi vert cru, chair",
    "source": "usda",
    "ndb": "09148",
    "description": "Kiwifruit, green, raw",
    "per100g": {
      "proteines": 1.14,
      "lipides": 0.52,
      "fibres": 3.0,
      "sodium": 3.0,
      "potassium": 312.0,
      "phosphore": 34.0,
      "glucides": 11.66
    },
    "carbohydrateByDifference": 14.66,
    "energyUSDA": 61.0,
    "lactose": false,
    "vegetarian": true
  },
  "mangue": {
    "id": "mangue",
    "nom": "Mangue crue, chair",
    "source": "usda",
    "ndb": "09176",
    "description": "Mangos, raw",
    "per100g": {
      "proteines": 0.82,
      "lipides": 0.38,
      "fibres": 1.6,
      "sodium": 1.0,
      "potassium": 168.0,
      "phosphore": 14.0,
      "glucides": 13.38
    },
    "carbohydrateByDifference": 14.98,
    "energyUSDA": 60.0,
    "lactose": false,
    "vegetarian": true
  },
  "courge": {
    "id": "courge",
    "nom": "Graines de courge décortiquées",
    "source": "usda",
    "ndb": "12014",
    "description": "Seeds, pumpkin and squash seed kernels, dried",
    "per100g": {
      "proteines": 30.23,
      "lipides": 49.05,
      "fibres": 6.0,
      "sodium": 7.0,
      "potassium": 809.0,
      "phosphore": 1233.0,
      "glucides": 4.71
    },
    "carbohydrateByDifference": 10.71,
    "energyUSDA": 559.0,
    "lactose": false,
    "vegetarian": true
  },
  "sesame": {
    "id": "sesame",
    "nom": "Graines de sésame sèches",
    "source": "usda",
    "ndb": "12023",
    "description": "Seeds, sesame seeds, whole, dried",
    "per100g": {
      "proteines": 17.73,
      "lipides": 49.67,
      "fibres": 11.8,
      "sodium": 11.0,
      "potassium": 468.0,
      "phosphore": 629.0,
      "glucides": 11.65
    },
    "carbohydrateByDifference": 23.45,
    "energyUSDA": 573.0,
    "lactose": false,
    "vegetarian": true
  },
  "quinoa": {
    "id": "quinoa",
    "nom": "Quinoa cuit",
    "source": "usda",
    "ndb": "20137",
    "description": "Quinoa, cooked",
    "per100g": {
      "proteines": 4.4,
      "lipides": 1.92,
      "fibres": 2.8,
      "sodium": 7.0,
      "potassium": 172.0,
      "phosphore": 152.0,
      "glucides": 18.5
    },
    "carbohydrateByDifference": 21.3,
    "energyUSDA": 120.0,
    "lactose": false,
    "vegetarian": true
  },
  "chocolat": {
    "id": "chocolat",
    "nom": "Chocolat noir 70–85 %",
    "source": "usda",
    "ndb": "19904",
    "description": "Chocolate, dark, 70-85% cacao solids",
    "per100g": {
      "proteines": 7.79,
      "lipides": 42.63,
      "fibres": 10.9,
      "sodium": 20.0,
      "potassium": 715.0,
      "phosphore": 308.0,
      "glucides": 35.0
    },
    "carbohydrateByDifference": 45.9,
    "energyUSDA": 598.0,
    "lactose": false,
    "vegetarian": true
  },
  "fromage-blanc": {
    "id": "fromage-blanc",
    "nom": "Fromage blanc nature 0 %",
    "source": "locale",
    "description": "Référence exacte non disponible : aucune assimilation au cottage cheese.",
    "per100g": {},
    "lactose": true,
    "vegetarian": true
  }
};
export const snackSourceUrl = "https://www.ars.usda.gov/ARSUserFiles/80400525/Data/SR-Legacy/SR-Leg_ASC.zip";
