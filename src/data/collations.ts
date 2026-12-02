export type SnackCategory = "sucrees" | "salees" | "sportives" | "equilibrees";
export type SnackIngredient = { ingredientId: string; grammes: number };
export type SnackRecipe = { id: string; name: string; collection: string; category: SnackCategory; portions: number; prep: number; cook: number; rest: number; difficulty: string; ingredients: SnackIngredient[]; description: string; steps: string[]; storage: string; tip: string };
export const snackCategories: Record<SnackCategory, string> = { sucrees: "Collations sucrées", salees: "Collations salées", sportives: "Collations sportives", equilibrees: "Collations équilibrées et anti-inflammatoires" };
export const snacks: SnackRecipe[] = [
  {
    "id": "mini-pancakes-banane-avoine",
    "name": "Mini-pancakes à la banane et aux flocons d’avoine",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 2,
    "prep": 10,
    "cook": 8,
    "rest": 5,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "banane",
        "grammes": 100
      },
      {
        "ingredientId": "avoine",
        "grammes": 40
      },
      {
        "ingredientId": "oeuf",
        "grammes": 50
      },
      {
        "ingredientId": "huile",
        "grammes": 3
      }
    ],
    "description": "De petits pancakes moelleux, sucrés par la banane, sans sucre ajouté.",
    "steps": [
      "Mixer les flocons pour obtenir une farine et écraser la banane.",
      "Mélanger les flocons, la banane et l’œuf ; laisser épaissir 5 minutes.",
      "Huiler légèrement la poêle avec l’huile pesée, déposer de petits disques et cuire 2 à 3 minutes par face, jusqu’à cuisson complète de l’œuf.",
      "Partager la préparation en portions égales et ajouter les fruits prévus."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "La banane peut être remplacée par de la pomme finement râpée ; la texture changera."
  },
  {
    "id": "verrine-yaourt-fruits-rouges-chia",
    "name": "Verrine de yaourt nature aux fruits rouges et graines de chia",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 10,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "yaourt",
        "grammes": 125
      },
      {
        "ingredientId": "framboise",
        "grammes": 40
      },
      {
        "ingredientId": "myrtille",
        "grammes": 30
      },
      {
        "ingredientId": "chia",
        "grammes": 8
      }
    ],
    "description": "Une verrine fraîche et croquante, avec des fruits entiers.",
    "steps": [
      "Laver les fruits et les sécher.",
      "Mélanger le yaourt aux graines de chia ; laisser épaissir 10 minutes.",
      "Alterner le yaourt et les fruits dans une verrine."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Changer les fruits selon la saison ; choisir un yaourt nature, sans sucre ajouté."
  },
  {
    "id": "boules-energetiques-dattes-cacahuete",
    "name": "Boules énergétiques maison à l’avoine, aux dattes et à la purée de cacahuète",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 4,
    "prep": 15,
    "cook": 0,
    "rest": 30,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "avoine",
        "grammes": 60
      },
      {
        "ingredientId": "datte",
        "grammes": 80
      },
      {
        "ingredientId": "cacahuete",
        "grammes": 40
      },
      {
        "ingredientId": "eau",
        "grammes": 20
      }
    ],
    "description": "Huit bouchées à partager : deux boules constituent une portion.",
    "steps": [
      "Mixer les dattes dénoyautées avec l’eau jusqu’à obtenir une pâte.",
      "Incorporer les flocons et la purée de cacahuète sans sel ; mélanger.",
      "Former huit boules de même taille et réfrigérer 30 minutes."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "Les dattes contiennent des sucres naturellement présents : ne pas assimiler ces boules à une collation sans glucides."
  },
  {
    "id": "pudding-chia-fruits",
    "name": "Pudding de chia aux fruits",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 2,
    "prep": 10,
    "cook": 0,
    "rest": 120,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "chia",
        "grammes": 30
      },
      {
        "ingredientId": "lait",
        "grammes": 240
      },
      {
        "ingredientId": "mangue",
        "grammes": 80
      },
      {
        "ingredientId": "kiwi",
        "grammes": 60
      }
    ],
    "description": "Un pudding crémeux garni de mangue et de kiwi.",
    "steps": [
      "Mélanger les graines de chia au lait ; remuer à nouveau après 10 minutes.",
      "Réfrigérer au moins 2 heures jusqu’à gélification.",
      "Peler les fruits, peser la chair, couper et répartir sur les deux puddings."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les graines doivent être bien hydratées ; ne pas les avaler sèches."
  },
  {
    "id": "pomme-four-cannelle-noix",
    "name": "Pomme au four à la cannelle et aux noix",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 1,
    "prep": 10,
    "cook": 25,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pomme",
        "grammes": 150
      },
      {
        "ingredientId": "noix",
        "grammes": 10
      },
      {
        "ingredientId": "cannelle",
        "grammes": 0.5
      },
      {
        "ingredientId": "eau",
        "grammes": 30
      }
    ],
    "description": "Une pomme fondante, garnie de noix, sans sucre ajouté.",
    "steps": [
      "Préchauffer le four à 180 °C. Laver et évider la pomme ; peser 150 g de chair.",
      "Garnir de noix concassées et de cannelle. Placer dans un petit plat avec l’eau.",
      "Cuire 25 minutes ou jusqu’à ce que la pomme soit tendre."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "Remplacer la pomme par une poire de même poids ; ajuster le temps de cuisson."
  },
  {
    "id": "smoothie-fraise-yaourt",
    "name": "Smoothie fraise et yaourt nature",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "fraise",
        "grammes": 100
      },
      {
        "ingredientId": "yaourt",
        "grammes": 125
      },
      {
        "ingredientId": "eau",
        "grammes": 30
      }
    ],
    "description": "Une boisson fraîche à base de fraises et de yaourt nature.",
    "steps": [
      "Laver et équeuter les fraises.",
      "Mixer tous les ingrédients sans ajouter de sucre.",
      "Verser dans un verre et consommer aussitôt."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le fruit entier reste à privilégier pour la mastication et la satiété ; le smoothie ne remplace pas l’eau."
  },
  {
    "id": "muffins-carotte-avoine",
    "name": "Muffins maison à la carotte et à l’avoine",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 4,
    "prep": 15,
    "cook": 22,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "carotte",
        "grammes": 120
      },
      {
        "ingredientId": "avoine",
        "grammes": 80
      },
      {
        "ingredientId": "banane",
        "grammes": 100
      },
      {
        "ingredientId": "oeuf",
        "grammes": 100
      },
      {
        "ingredientId": "yaourt",
        "grammes": 80
      },
      {
        "ingredientId": "huile",
        "grammes": 10
      },
      {
        "ingredientId": "levure",
        "grammes": 3
      },
      {
        "ingredientId": "cannelle",
        "grammes": 1
      }
    ],
    "description": "Quatre muffins à la carotte, dont la douceur vient de la banane.",
    "steps": [
      "Préchauffer le four à 180 °C et mixer les flocons en farine.",
      "Râper la carotte ; mélanger avec la banane écrasée, les œufs, le yaourt et l’huile.",
      "Incorporer l’avoine, la cannelle et la levure ; répartir dans quatre moules.",
      "Cuire 22 minutes ; la lame d’un couteau doit ressortir sans pâte crue."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "La levure chimique apporte sodium et phosphates ; vérifier sa composition si une restriction médicale existe."
  },
  {
    "id": "fromage-blanc-poire-cannelle",
    "name": "Fromage blanc à la poire et à la cannelle",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "fromage-blanc",
        "grammes": 125
      },
      {
        "ingredientId": "poire",
        "grammes": 100
      },
      {
        "ingredientId": "cannelle",
        "grammes": 0.5
      }
    ],
    "description": "Du fromage blanc nature accompagné de poire fraîche.",
    "steps": [
      "Laver, évider et couper la poire.",
      "Déposer le fromage blanc dans un bol, ajouter la poire et la cannelle."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les chiffres du fromage blanc exact sont indisponibles ; choisir un yaourt dans les substitutions permet un calcul USDA explicite."
  },
  {
    "id": "compote-maison",
    "name": "Compote maison sans sucre ajouté",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 2,
    "prep": 10,
    "cook": 15,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pomme",
        "grammes": 300
      },
      {
        "ingredientId": "eau",
        "grammes": 60
      },
      {
        "ingredientId": "cannelle",
        "grammes": 0.5
      }
    ],
    "description": "Une compote de pommes maison, à servir en deux petites portions.",
    "steps": [
      "Laver et évider les pommes puis couper 300 g de chair en dés.",
      "Cuire à couvert avec l’eau et la cannelle 15 minutes à feu doux.",
      "Écraser à la fourchette et partager la totalité en deux portions."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "Sans sucre ajouté ne signifie pas sans sucres : les glucides des pommes sont présents."
  },
  {
    "id": "pancakes-fruits-avoine",
    "name": "Pancakes aux fruits et à l’avoine",
    "collection": "Mes collations saines",
    "category": "sucrees",
    "portions": 2,
    "prep": 10,
    "cook": 8,
    "rest": 5,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "banane",
        "grammes": 80
      },
      {
        "ingredientId": "avoine",
        "grammes": 50
      },
      {
        "ingredientId": "oeuf",
        "grammes": 50
      },
      {
        "ingredientId": "huile",
        "grammes": 3
      },
      {
        "ingredientId": "fraise",
        "grammes": 80
      },
      {
        "ingredientId": "orange",
        "grammes": 80
      }
    ],
    "description": "Des pancakes d’avoine servis avec fraises et quartiers d’orange.",
    "steps": [
      "Mixer les flocons pour obtenir une farine et écraser la banane.",
      "Mélanger les flocons, la banane et l’œuf ; laisser épaissir 5 minutes.",
      "Huiler légèrement la poêle avec l’huile pesée, déposer de petits disques et cuire 2 à 3 minutes par face, jusqu’à cuisson complète de l’œuf.",
      "Partager la préparation en portions égales et ajouter les fruits prévus."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "Les fruits de garniture sont inclus dans les quantités et le calcul par portion."
  },
  {
    "id": "tartine-avocat-oeuf",
    "name": "Tartine complète à l’avocat et à l’œuf",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 1,
    "prep": 5,
    "cook": 10,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pain",
        "grammes": 35
      },
      {
        "ingredientId": "avocat",
        "grammes": 40
      },
      {
        "ingredientId": "oeuf",
        "grammes": 50
      },
      {
        "ingredientId": "citron",
        "grammes": 5
      }
    ],
    "description": "Une tartine complète avec avocat écrasé et œuf bien cuit.",
    "steps": [
      "Cuire l’œuf dans l’eau bouillante 10 minutes, refroidir et retirer la coquille.",
      "Griller le pain ; écraser l’avocat avec le citron.",
      "Tartiner le pain et ajouter l’œuf tranché."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Pour une préparation sans œuf, utiliser davantage de houmous ; recalculer les apports plutôt que supposer une équivalence."
  },
  {
    "id": "houmous-batonnets",
    "name": "Houmous maison accompagné de bâtonnets de carottes et de concombre",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 2,
    "prep": 15,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pois-chiche",
        "grammes": 120
      },
      {
        "ingredientId": "tahini",
        "grammes": 12
      },
      {
        "ingredientId": "citron",
        "grammes": 15
      },
      {
        "ingredientId": "huile",
        "grammes": 5
      },
      {
        "ingredientId": "eau",
        "grammes": 25
      },
      {
        "ingredientId": "carotte",
        "grammes": 100
      },
      {
        "ingredientId": "concombre",
        "grammes": 100
      }
    ],
    "description": "Un houmous sans sel ajouté, servi avec des légumes crus.",
    "steps": [
      "Mixer les pois chiches cuits et égouttés avec le tahini, le citron, l’huile et l’eau.",
      "Laver les légumes et les tailler en bâtonnets.",
      "Répartir le houmous et les légumes dans deux assiettes."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Choisir des pois chiches cuits sans sel ; les conserves salées ne correspondent pas à la référence utilisée."
  },
  {
    "id": "mini-muffins-legumes",
    "name": "Mini-muffins salés aux légumes",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 4,
    "prep": 15,
    "cook": 20,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "courgette",
        "grammes": 100
      },
      {
        "ingredientId": "carotte",
        "grammes": 60
      },
      {
        "ingredientId": "farine",
        "grammes": 60
      },
      {
        "ingredientId": "oeuf",
        "grammes": 100
      },
      {
        "ingredientId": "yaourt",
        "grammes": 60
      },
      {
        "ingredientId": "huile",
        "grammes": 8
      },
      {
        "ingredientId": "levure",
        "grammes": 3
      },
      {
        "ingredientId": "persil",
        "grammes": 4
      }
    ],
    "description": "Huit mini-muffins : deux pièces constituent une portion.",
    "steps": [
      "Préchauffer le four à 180 °C ; râper les légumes.",
      "Mélanger les œufs, le yaourt et l’huile ; ajouter farine, levure, légumes et persil.",
      "Répartir dans huit petits moules et cuire 20 minutes jusqu’à cuisson complète."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "La levure contient des phosphates ; ne pas qualifier automatiquement cette recette d’adaptée à la maladie rénale."
  },
  {
    "id": "tartine-fromage-frais-herbes",
    "name": "Tartine au fromage frais et aux herbes",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pain",
        "grammes": 35
      },
      {
        "ingredientId": "fromage-frais",
        "grammes": 20
      },
      {
        "ingredientId": "persil",
        "grammes": 3
      }
    ],
    "description": "Une tartine de fromage frais relevée au persil.",
    "steps": [
      "Laver et ciseler le persil.",
      "Mélanger le fromage frais et le persil puis tartiner le pain."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le sel et la matière grasse varient selon la marque du fromage ; vérifier l’étiquette du produit réellement utilisé."
  },
  {
    "id": "omelette-legumes",
    "name": "Omelette aux légumes",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 1,
    "prep": 10,
    "cook": 8,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "oeuf",
        "grammes": 100
      },
      {
        "ingredientId": "tomate",
        "grammes": 40
      },
      {
        "ingredientId": "champignon",
        "grammes": 40
      },
      {
        "ingredientId": "epinard",
        "grammes": 20
      },
      {
        "ingredientId": "huile",
        "grammes": 3
      }
    ],
    "description": "Une petite omelette garnie de tomate, champignons et épinards.",
    "steps": [
      "Laver et couper les légumes. Les faire revenir dans l’huile pesée 4 minutes.",
      "Battre les œufs et verser sur les légumes.",
      "Cuire à feu doux jusqu’à ce que les œufs soient entièrement pris ; replier et servir."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les épinards apportent du potassium ; ne pas les supprimer sans objectif clinique individualisé."
  },
  {
    "id": "mini-sandwich-poulet",
    "name": "Mini-sandwich au poulet et aux crudités",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 1,
    "prep": 10,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pain",
        "grammes": 40
      },
      {
        "ingredientId": "poulet",
        "grammes": 40
      },
      {
        "ingredientId": "salade",
        "grammes": 10
      },
      {
        "ingredientId": "tomate",
        "grammes": 30
      },
      {
        "ingredientId": "carotte",
        "grammes": 20
      },
      {
        "ingredientId": "yaourt",
        "grammes": 10
      }
    ],
    "description": "Un petit sandwich complet au poulet cuit et aux crudités.",
    "steps": [
      "Laver les légumes et râper la carotte.",
      "Tartiner le pain de yaourt nature.",
      "Garnir de poulet déjà bien cuit et refroidi puis de crudités."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le poids du poulet correspond à de la viande cuite ; ne pas remplacer gramme pour gramme par un poids cru."
  },
  {
    "id": "toast-tomate-huile-olive",
    "name": "Toast complet à la tomate et à l’huile d’olive",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 1,
    "prep": 5,
    "cook": 2,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pain",
        "grammes": 35
      },
      {
        "ingredientId": "tomate",
        "grammes": 60
      },
      {
        "ingredientId": "huile",
        "grammes": 5
      },
      {
        "ingredientId": "persil",
        "grammes": 2
      }
    ],
    "description": "Un toast méditerranéen à la tomate, sans sel ajouté.",
    "steps": [
      "Griller le pain 2 minutes.",
      "Laver et trancher la tomate, disposer sur le toast.",
      "Répartir l’huile pesée et le persil."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le pain contient déjà du sodium ; l’absence de sel ajouté ne signifie pas absence de sodium."
  },
  {
    "id": "galettes-legumes",
    "name": "Galettes de légumes maison",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 2,
    "prep": 15,
    "cook": 10,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "courgette",
        "grammes": 120
      },
      {
        "ingredientId": "carotte",
        "grammes": 80
      },
      {
        "ingredientId": "oeuf",
        "grammes": 50
      },
      {
        "ingredientId": "avoine",
        "grammes": 30
      },
      {
        "ingredientId": "huile",
        "grammes": 6
      },
      {
        "ingredientId": "yaourt",
        "grammes": 40
      },
      {
        "ingredientId": "persil",
        "grammes": 3
      }
    ],
    "description": "Quatre galettes de courgette et carotte, servies avec une sauce au yaourt.",
    "steps": [
      "Râper les légumes et mélanger avec l’œuf et les flocons ; laisser épaissir 5 minutes.",
      "Former quatre galettes et cuire avec l’huile pesée 4 à 5 minutes par face.",
      "Mélanger le yaourt et le persil ; partager les galettes et la sauce en deux."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "Cuire l’œuf à cœur ; les galettes peuvent être cuites au four, en ajustant le temps."
  },
  {
    "id": "oeuf-dur-legumes",
    "name": "Œuf dur accompagné de légumes frais",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 1,
    "prep": 5,
    "cook": 10,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "oeuf",
        "grammes": 50
      },
      {
        "ingredientId": "tomate",
        "grammes": 50
      },
      {
        "ingredientId": "concombre",
        "grammes": 50
      },
      {
        "ingredientId": "radis",
        "grammes": 30
      }
    ],
    "description": "Un œuf bien cuit et une assiette de légumes croquants.",
    "steps": [
      "Cuire l’œuf 10 minutes dans l’eau bouillante, refroidir et retirer la coquille.",
      "Laver et couper les légumes.",
      "Servir l’œuf en deux moitiés avec les légumes."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les quantités sont pesées hors coquille ; les apports sont calculés à partir des ingrédients avant cuisson."
  },
  {
    "id": "tartine-thon-crudites",
    "name": "Tartine au thon et aux crudités",
    "collection": "Mes collations saines",
    "category": "salees",
    "portions": 1,
    "prep": 10,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pain",
        "grammes": 35
      },
      {
        "ingredientId": "thon",
        "grammes": 40
      },
      {
        "ingredientId": "carotte",
        "grammes": 25
      },
      {
        "ingredientId": "tomate",
        "grammes": 30
      },
      {
        "ingredientId": "salade",
        "grammes": 10
      },
      {
        "ingredientId": "citron",
        "grammes": 5
      }
    ],
    "description": "Une tartine de thon au naturel sans sel, avec crudités.",
    "steps": [
      "Égoutter le thon et l’émietter avec le jus de citron.",
      "Laver les crudités, râper la carotte et trancher la tomate.",
      "Garnir le pain de salade, tomate, thon et carotte."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le thon est une source de purines ; en cas de goutte, faire valider le choix et la portion."
  },
  {
    "id": "smoothie-energetique-banane",
    "name": "Smoothie énergétique à la banane",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "banane",
        "grammes": 100
      },
      {
        "ingredientId": "lait",
        "grammes": 200
      },
      {
        "ingredientId": "avoine",
        "grammes": 25
      }
    ],
    "description": "Un smoothie plus consistant avec banane, lait et avoine.",
    "steps": [
      "Mixer tous les ingrédients jusqu’à consistance homogène.",
      "Verser dans un verre et consommer aussitôt."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "L’apport doit s’intégrer aux besoins et à la tolérance digestive ; aucune performance sportive n’est garantie."
  },
  {
    "id": "pancakes-proteines",
    "name": "Pancakes protéinés",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 2,
    "prep": 10,
    "cook": 8,
    "rest": 5,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "fromage-blanc",
        "grammes": 150
      },
      {
        "ingredientId": "oeuf",
        "grammes": 100
      },
      {
        "ingredientId": "avoine",
        "grammes": 60
      },
      {
        "ingredientId": "huile",
        "grammes": 4
      },
      {
        "ingredientId": "myrtille",
        "grammes": 60
      }
    ],
    "description": "Des pancakes au fromage blanc et aux œufs, sans poudre protéinée.",
    "steps": [
      "Mixer les flocons puis mélanger avec le fromage blanc et les œufs.",
      "Laisser épaissir 5 minutes ; huiler la poêle avec l’huile pesée.",
      "Cuire 2 à 3 minutes par face jusqu’à cuisson complète ; servir avec les myrtilles."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "La teneur exacte du fromage blanc manque : le qualificatif « protéiné » décrit les ingrédients, pas une allégation réglementaire validée."
  },
  {
    "id": "boules-energetiques-avoine",
    "name": "Boules énergétiques à l’avoine",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 3,
    "prep": 15,
    "cook": 0,
    "rest": 30,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "avoine",
        "grammes": 60
      },
      {
        "ingredientId": "datte",
        "grammes": 60
      },
      {
        "ingredientId": "cacahuete",
        "grammes": 30
      },
      {
        "ingredientId": "sesame",
        "grammes": 9
      },
      {
        "ingredientId": "eau",
        "grammes": 20
      }
    ],
    "description": "Six boules d’avoine enrobées de sésame : deux par portion.",
    "steps": [
      "Mixer les dattes avec l’eau ; ajouter l’avoine et la purée de cacahuète.",
      "Former six boules et les rouler dans le sésame pesé.",
      "Réfrigérer 30 minutes avant de partager en trois portions."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "Collation concentrée en énergie ; respecter la portion plutôt que manger toute la préparation."
  },
  {
    "id": "yaourt-fruits-avoine",
    "name": "Yaourt aux fruits et aux flocons d’avoine",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "yaourt",
        "grammes": 170
      },
      {
        "ingredientId": "banane",
        "grammes": 60
      },
      {
        "ingredientId": "pomme",
        "grammes": 60
      },
      {
        "ingredientId": "avoine",
        "grammes": 25
      }
    ],
    "description": "Un bol de yaourt avec avoine et fruits entiers.",
    "steps": [
      "Laver, évider et couper la pomme ; peler la banane.",
      "Verser le yaourt dans un bol puis ajouter les flocons et les fruits."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les quantités de céréales et de fruits doivent être adaptées aux besoins de la journée."
  },
  {
    "id": "tartine-cacahuete-banane",
    "name": "Tartine au beurre de cacahuète et à la banane",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pain",
        "grammes": 40
      },
      {
        "ingredientId": "cacahuete",
        "grammes": 15
      },
      {
        "ingredientId": "banane",
        "grammes": 60
      }
    ],
    "description": "Une tartine complète à la purée de cacahuète sans sel et à la banane.",
    "steps": [
      "Tartiner le pain avec la purée de cacahuète pesée.",
      "Peler, peser et trancher la banane ; disposer sur le pain."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Vérifier l’absence de sel et de sucre ajoutés sur la purée de cacahuète ; éviter en cas d’allergie."
  },
  {
    "id": "collation-pre-entrainement",
    "name": "Collation pré-entraînement",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "banane",
        "grammes": 100
      },
      {
        "ingredientId": "datte",
        "grammes": 30
      },
      {
        "ingredientId": "amande",
        "grammes": 10
      }
    ],
    "description": "Une petite assiette de banane, dattes et amandes.",
    "steps": [
      "Peler la banane et dénoyauter les dattes.",
      "Peser et disposer les fruits avec les amandes."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le délai avant l’effort et les fibres sont à adapter à la tolérance digestive ; les dattes ne sont pas nécessaires à tous les entraînements."
  },
  {
    "id": "collation-post-entrainement",
    "name": "Collation post-entraînement",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 1,
    "prep": 5,
    "cook": 10,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "oeuf",
        "grammes": 100
      },
      {
        "ingredientId": "pain",
        "grammes": 35
      },
      {
        "ingredientId": "orange",
        "grammes": 100
      },
      {
        "ingredientId": "lait",
        "grammes": 150
      }
    ],
    "description": "Œufs, pain complet, orange et lait, à répartir selon les besoins après l’effort.",
    "steps": [
      "Cuire les œufs à l’eau bouillante 10 minutes et retirer les coquilles.",
      "Peler l’orange, peser la chair, servir avec le pain et le lait pesé."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Il s’agit d’une collation substantielle ; un repas proche de l’effort peut déjà couvrir ces besoins."
  },
  {
    "id": "muffins-proteines",
    "name": "Muffins protéinés maison",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 4,
    "prep": 15,
    "cook": 22,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "fromage-blanc",
        "grammes": 150
      },
      {
        "ingredientId": "oeuf",
        "grammes": 100
      },
      {
        "ingredientId": "avoine",
        "grammes": 80
      },
      {
        "ingredientId": "banane",
        "grammes": 100
      },
      {
        "ingredientId": "chocolat",
        "grammes": 20
      },
      {
        "ingredientId": "levure",
        "grammes": 3
      }
    ],
    "description": "Quatre muffins au fromage blanc, avoine et chocolat noir, sans poudre protéinée.",
    "steps": [
      "Préchauffer le four à 180 °C et mixer les flocons.",
      "Mélanger fromage blanc, œufs et banane écrasée ; incorporer avoine, levure et chocolat concassé.",
      "Répartir dans quatre moules et cuire 22 minutes ; vérifier la cuisson à cœur."
    ],
    "storage": "Refroidir puis conserver dans une boîte au réfrigérateur à 4 °C maximum, jusqu’à 48 heures. Congeler les portions pour une conservation plus longue.",
    "tip": "Les apports du fromage blanc exact sont indisponibles ; ne pas utiliser ces muffins comme supplémentation protéique prescrite."
  },
  {
    "id": "smoothie-recuperation",
    "name": "Smoothie de récupération",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "lait",
        "grammes": 250
      },
      {
        "ingredientId": "banane",
        "grammes": 80
      },
      {
        "ingredientId": "fraise",
        "grammes": 80
      },
      {
        "ingredientId": "avoine",
        "grammes": 20
      }
    ],
    "description": "Un smoothie lait, banane et fraise, sans complément protéiné.",
    "steps": [
      "Laver et équeuter les fraises, peler la banane.",
      "Mixer avec le lait et l’avoine puis consommer aussitôt."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le nom décrit un usage possible ; la récupération dépend aussi du repas, de l’hydratation et du repos."
  },
  {
    "id": "bowl-energetique",
    "name": "Bowl énergétique aux fruits et céréales",
    "collection": "Mes collations saines",
    "category": "sportives",
    "portions": 1,
    "prep": 10,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "quinoa",
        "grammes": 100
      },
      {
        "ingredientId": "yaourt",
        "grammes": 100
      },
      {
        "ingredientId": "banane",
        "grammes": 60
      },
      {
        "ingredientId": "fraise",
        "grammes": 60
      },
      {
        "ingredientId": "amande",
        "grammes": 10
      }
    ],
    "description": "Un bol de quinoa cuit, fruits, yaourt et amandes.",
    "steps": [
      "Utiliser du quinoa déjà cuit et refroidi rapidement ; peser 100 g.",
      "Laver les fraises, trancher la banane et concasser les amandes.",
      "Assembler le bol avec le yaourt."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le poids de quinoa est un poids cuit ; remplacer par un poids sec fausserait les apports."
  },
  {
    "id": "yaourt-fruits-rouges",
    "name": "Yaourt nature aux fruits rouges",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "yaourt",
        "grammes": 125
      },
      {
        "ingredientId": "fraise",
        "grammes": 50
      },
      {
        "ingredientId": "framboise",
        "grammes": 50
      }
    ],
    "description": "Un yaourt nature avec fraises et framboises entières.",
    "steps": [
      "Laver les fruits et couper les fraises.",
      "Verser le yaourt dans un bol et ajouter les fruits."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les fruits rouges participent à la variété alimentaire ; cette recette n’est pas un traitement anti-inflammatoire."
  },
  {
    "id": "melange-noix-graines",
    "name": "Mélange de noix et graines en portion contrôlée",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 2,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "noix",
        "grammes": 10
      },
      {
        "ingredientId": "amande",
        "grammes": 10
      },
      {
        "ingredientId": "courge",
        "grammes": 5
      }
    ],
    "description": "Un mélange de 25 g de noix, amandes et graines de courge non salées.",
    "steps": [
      "Peser séparément les ingrédients non salés.",
      "Mélanger et servir la totalité comme une seule portion."
    ],
    "storage": "Conserver dans une boîte hermétique, au frais, au sec et à l’abri de la lumière ; respecter les dates des ingrédients.",
    "tip": "Les oléagineux sont concentrés en énergie, potassium et phosphore ; les portions rénales doivent être individualisées."
  },
  {
    "id": "salade-fruits",
    "name": "Salade de fruits frais",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 10,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "orange",
        "grammes": 50
      },
      {
        "ingredientId": "pomme",
        "grammes": 50
      },
      {
        "ingredientId": "fraise",
        "grammes": 40
      },
      {
        "ingredientId": "kiwi",
        "grammes": 40
      }
    ],
    "description": "Une salade de fruits de saison, sans sirop ajouté.",
    "steps": [
      "Laver les fruits ; peler l’orange et le kiwi, évider la pomme.",
      "Peser la chair, couper et mélanger délicatement."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les fruits entiers apportent des fibres ; ajuster la portion si un objectif glucidique est prescrit."
  },
  {
    "id": "tartine-avocat-huile-olive",
    "name": "Tartine à l’avocat et à l’huile d’olive",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 5,
    "cook": 2,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pain",
        "grammes": 35
      },
      {
        "ingredientId": "avocat",
        "grammes": 40
      },
      {
        "ingredientId": "huile",
        "grammes": 3
      },
      {
        "ingredientId": "citron",
        "grammes": 5
      }
    ],
    "description": "Une tartine complète garnie d’avocat, citron et huile d’olive.",
    "steps": [
      "Griller le pain 2 minutes.",
      "Trancher l’avocat, l’arroser de citron et le disposer sur le pain.",
      "Ajouter l’huile pesée."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "L’avocat contient du potassium ; aucune adaptation rénale automatique n’est possible sans bilan et limites prescrites."
  },
  {
    "id": "pudding-chia",
    "name": "Pudding de chia",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 2,
    "prep": 5,
    "cook": 0,
    "rest": 120,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "chia",
        "grammes": 30
      },
      {
        "ingredientId": "lait",
        "grammes": 240
      },
      {
        "ingredientId": "myrtille",
        "grammes": 60
      }
    ],
    "description": "Deux petits puddings de chia, garnis de myrtilles.",
    "steps": [
      "Mélanger le lait et les graines ; remuer après 10 minutes.",
      "Réfrigérer au moins 2 heures.",
      "Répartir dans deux verres et garnir de myrtilles lavées."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Hydrater complètement les graines ; cette collation ne garantit pas un effet anti-inflammatoire."
  },
  {
    "id": "smoothie-fruits-rouges",
    "name": "Smoothie aux fruits rouges",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "fraise",
        "grammes": 60
      },
      {
        "ingredientId": "framboise",
        "grammes": 60
      },
      {
        "ingredientId": "myrtille",
        "grammes": 40
      },
      {
        "ingredientId": "eau",
        "grammes": 80
      }
    ],
    "description": "Une boisson de fruits rouges mixés, sans sucre ajouté.",
    "steps": [
      "Laver et préparer les fruits.",
      "Mixer avec l’eau, servir immédiatement sans filtrer."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "La consommation de fruits entiers peut être plus rassasiante ; les glucides restent à compter."
  },
  {
    "id": "houmous-legumes",
    "name": "Houmous maison et légumes",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 2,
    "prep": 15,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pois-chiche",
        "grammes": 120
      },
      {
        "ingredientId": "tahini",
        "grammes": 12
      },
      {
        "ingredientId": "citron",
        "grammes": 15
      },
      {
        "ingredientId": "huile",
        "grammes": 5
      },
      {
        "ingredientId": "eau",
        "grammes": 25
      },
      {
        "ingredientId": "brocoli",
        "grammes": 60
      },
      {
        "ingredientId": "tomate",
        "grammes": 80
      },
      {
        "ingredientId": "poivron",
        "grammes": 60
      }
    ],
    "description": "Un houmous avec tomates, poivron et bouquets de brocoli.",
    "steps": [
      "Mixer les pois chiches cuits et égouttés avec tahini, citron, huile et eau.",
      "Laver les légumes ; couper le poivron et détacher de petits bouquets de brocoli.",
      "Partager le houmous et les légumes en deux portions."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Cuire le brocoli si le cru est mal toléré ; son changement d’état nécessite une référence nutritionnelle correspondante."
  },
  {
    "id": "fromage-blanc-fruits",
    "name": "Fromage blanc aux fruits",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "fromage-blanc",
        "grammes": 125
      },
      {
        "ingredientId": "fraise",
        "grammes": 60
      },
      {
        "ingredientId": "orange",
        "grammes": 60
      }
    ],
    "description": "Une verrine de fromage blanc, fraises et orange.",
    "steps": [
      "Laver les fraises et peler l’orange ; peser la chair.",
      "Couper les fruits et les déposer sur le fromage blanc."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Le produit laitier exact n’a pas de référence validée ici ; les apports incomplets sont signalés."
  },
  {
    "id": "fruits-amandes",
    "name": "Collation à base de fruits et d’amandes",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 5,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "pomme",
        "grammes": 120
      },
      {
        "ingredientId": "amande",
        "grammes": 15
      }
    ],
    "description": "Des quartiers de pomme et une portion pesée d’amandes.",
    "steps": [
      "Laver et évider la pomme, couper 120 g de chair en quartiers.",
      "Servir avec 15 g d’amandes non salées."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Les amandes peuvent être remplacées par des noix pesées ; les apports seront recalculés et ne sont pas équivalents."
  },
  {
    "id": "verrine-yaourt-avoine-fruits",
    "name": "Verrine de yaourt, avoine et fruits",
    "collection": "Mes collations saines",
    "category": "equilibrees",
    "portions": 1,
    "prep": 10,
    "cook": 0,
    "rest": 0,
    "difficulty": "Facile",
    "ingredients": [
      {
        "ingredientId": "yaourt",
        "grammes": 125
      },
      {
        "ingredientId": "avoine",
        "grammes": 15
      },
      {
        "ingredientId": "poire",
        "grammes": 50
      },
      {
        "ingredientId": "kiwi",
        "grammes": 40
      }
    ],
    "description": "Une verrine en couches de yaourt, avoine, poire et kiwi.",
    "steps": [
      "Laver et évider la poire, peler le kiwi ; couper les fruits.",
      "Alterner yaourt, flocons et fruits dans une verrine."
    ],
    "storage": "Conserver couvert au réfrigérateur à 4 °C maximum ; consommer dans les 24 heures.",
    "tip": "Utiliser les flocons nature : un granola sucré ne correspond pas à cette référence."
  }
];
export const getSnack = (id: string) => snacks.find(r => r.id === id);
