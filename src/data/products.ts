export type ProductCategory =
  | 'Veg Pickles'
  | 'Non-Veg Pickles'
  | 'Powders & Podis'
  | 'Sweets'
  | 'Savory Snacks'
  | 'Healthy Snacks'
  | 'Healthy Premixes'
  | 'Spices & Masalas';

export type FlavourProfile =
  | 'Spicy & Tangy'
  | 'Sweet & Traditional'
  | 'Crispy & Savory'
  | 'Healthy & Millet'
  | 'Aromatic & Herbal'
  | 'Non-Veg Special';

export interface ProductVariant {
  weight: string;
  label: string;
  price: number;
  isCallForPrice?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  flavourProfiles: FlavourProfile[];
  description: string;
  ingredients?: string[];
  image: string;
  preOrder: boolean;
  popular?: boolean;
  variants: ProductVariant[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Veg Pickles",
  "Non-Veg Pickles",
  "Powders & Podis",
  "Sweets",
  "Savory Snacks",
  "Healthy Snacks",
  "Healthy Premixes",
  "Spices & Masalas",
];

export const FLAVOUR_PROFILES: FlavourProfile[] = [
  "Spicy & Tangy",
  "Sweet & Traditional",
  "Crispy & Savory",
  "Healthy & Millet",
  "Aromatic & Herbal",
  "Non-Veg Special",
];

export const PRODUCTS: Product[] = [
  {
    "id": "allam-pickle-ginger",
    "name": "Allam Pickle (Ginger)",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Handcrafted Allam Pickle (Ginger) prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/allam-pickle-ginger.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 800
      }
    ]
  },
  {
    "id": "gongura-pickle",
    "name": "Gongura Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Handcrafted Gongura Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/gongura-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 374
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 748
      }
    ]
  },
  {
    "id": "mamidi-allam-pickle",
    "name": "Mamidi Allam Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Handcrafted Mamidi Allam Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/mamidi-allam-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 220
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 440
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 820
      }
    ]
  },
  {
    "id": "pandu-mirchi-gongura-pickle",
    "name": "Pandu Mirchi Gongura Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Handcrafted Pandu Mirchi Gongura Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/pandu-mirchi-gongura-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      }
    ]
  },
  {
    "id": "tomato-pickle",
    "name": "Tomato Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Tomato Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/tomato-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 374
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 748
      }
    ]
  },
  {
    "id": "carrot-pickle",
    "name": "Carrot Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Carrot Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/carrot-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "cauliflower-pickle",
    "name": "Cauliflower Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Cauliflower Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/cauliflower-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 374
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 748
      }
    ]
  },
  {
    "id": "chikkudikaya-pickle",
    "name": "Chikkudikaya Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Chikkudikaya Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/chikkudikaya-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "chintakay-pandumirchi",
    "name": "Chintakay Pandumirchi",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Chintakay Pandumirchi prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/chintakay-pandumirchi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "drum-stick-mullakaya-pickle",
    "name": "Drum Stick (Mullakaya) Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Drum Stick (Mullakaya) Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/drum-stick-mullakaya-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "kakarakaya-pickle-bitter-gourd",
    "name": "Kakarakaya Pickle (Bitter Gourd)",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Kakarakaya Pickle (Bitter Gourd) prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/kakarakaya-pickle-bitter-gourd.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 374
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 748
      }
    ]
  },
  {
    "id": "kothimeera-pickle",
    "name": "Kothimeera Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/kothimeera-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "lemon-pickle",
    "name": "Lemon Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Lemon Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/lemon-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 374
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 748
      }
    ]
  },
  {
    "id": "onion-pickle",
    "name": "Onion Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Onion Pickle prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/onion-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 374
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 748
      }
    ]
  },
  {
    "id": "pandu-mirchi-pickle",
    "name": "Pandu Mirchi Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/pandu-mirchi-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 374
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 748
      }
    ]
  },
  {
    "id": "pudhina-pickle",
    "name": "Pudhina Pickle",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/pudhina-pickle.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "ulavacharu",
    "name": "Ulavacharu",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy"
    ],
    "description": "Handcrafted Ulavacharu prepared in small batches with traditional cold-pressed oil, sun-dried spices, and authentic homemade care. Pairs perfectly with hot steamed rice, dosa, and chapathi.",
    "image": "/products/ulavacharu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 125
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 225
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 450
      }
    ]
  },
  {
    "id": "usirikaya-pickle-amla",
    "name": "Usirikaya Pickle (Amla)",
    "category": "Veg Pickles",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/usirikaya-pickle-amla.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "boneless-chicken-pickle",
    "name": "Boneless Chicken Pickle",
    "category": "Non-Veg Pickles",
    "flavourProfiles": [
      "Non-Veg Special",
      "Spicy & Tangy"
    ],
    "description": "Rich, slow-cooked Boneless Chicken Pickle crafted with tender cuts, roasted South Indian spices, and aromatic tempering. A signature fiery accompaniment for hot rice and ghee.",
    "image": "/products/boneless-chicken-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 375
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 750
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1499
      }
    ]
  },
  {
    "id": "gongura-chicken-pickle",
    "name": "Gongura Chicken Pickle",
    "category": "Non-Veg Pickles",
    "flavourProfiles": [
      "Non-Veg Special",
      "Spicy & Tangy"
    ],
    "description": "Rich, slow-cooked Gongura Chicken Pickle crafted with tender cuts, roasted South Indian spices, and aromatic tempering. A signature fiery accompaniment for hot rice and ghee.",
    "image": "/products/gongura-chicken-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 440
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 880
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1750
      }
    ]
  },
  {
    "id": "mutton-boneless-pickle",
    "name": "Mutton Boneless Pickle",
    "category": "Non-Veg Pickles",
    "flavourProfiles": [
      "Non-Veg Special",
      "Spicy & Tangy"
    ],
    "description": "Rich, slow-cooked Mutton Boneless Pickle crafted with tender cuts, roasted South Indian spices, and aromatic tempering. A signature fiery accompaniment for hot rice and ghee.",
    "image": "/products/mutton-boneless-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 600
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 1200
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 2400
      }
    ]
  },
  {
    "id": "prawn-s-pickle",
    "name": "Prawns Pickle",
    "category": "Non-Veg Pickles",
    "flavourProfiles": [
      "Non-Veg Special",
      "Spicy & Tangy"
    ],
    "description": "Rich, slow-cooked Prawns Pickle crafted with tender cuts, roasted South Indian spices, and aromatic tempering. A signature fiery accompaniment for hot rice and ghee.",
    "image": "/products/prawn-s-pickle.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 500
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 999
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1999
      }
    ]
  },
  {
    "id": "chicken-pickle-with-bone",
    "name": "Chicken Pickle (With Bone)",
    "category": "Non-Veg Pickles",
    "flavourProfiles": [
      "Non-Veg Special",
      "Spicy & Tangy"
    ],
    "description": "Rich, slow-cooked Chicken Pickle (With Bone) crafted with tender cuts, roasted South Indian spices, and aromatic tempering. A signature fiery accompaniment for hot rice and ghee.",
    "image": "/products/chicken-pickle-with-bone.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 600
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1200
      }
    ]
  },
  {
    "id": "gongura-prawns",
    "name": "Gongura Prawns",
    "category": "Non-Veg Pickles",
    "flavourProfiles": [
      "Non-Veg Special",
      "Spicy & Tangy"
    ],
    "description": "Rich, slow-cooked Gongura Prawns crafted with tender cuts, roasted South Indian spices, and aromatic tempering. A signature fiery accompaniment for hot rice and ghee.",
    "image": "/products/gongura-prawns.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 600
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 1200
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 2400
      }
    ]
  },
  {
    "id": "mutton-keema-pickle-boneless",
    "name": "Mutton Keema Pickle (Boneless)",
    "category": "Non-Veg Pickles",
    "flavourProfiles": [
      "Non-Veg Special",
      "Spicy & Tangy"
    ],
    "description": "Rich, slow-cooked Mutton Keema Pickle (Boneless) crafted with tender cuts, roasted South Indian spices, and aromatic tempering. A signature fiery accompaniment for hot rice and ghee.",
    "image": "/products/mutton-keema-pickle-boneless.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 650
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 1300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 2600
      }
    ]
  },
  {
    "id": "idly-karam-podi",
    "name": "Idly Karam Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Idly Karam Podi packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/idly-karam-podi.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      }
    ]
  },
  {
    "id": "special-karivepaku-podi-curry-leaves",
    "name": "Special Karivepaku Podi (Curry Leaves)",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Special Karivepaku Podi (Curry Leaves) packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/special-karivepaku-podi-curry-leaves.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "velluli-karam-podi",
    "name": "Velluli Karam Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/velluli-karam-podi.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "flaxseed-avisaginja-podi",
    "name": "Flaxseed (Avisaginja) Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Flaxseed (Avisaginja) Podi packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/flaxseed-avisaginja-podi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "instant-chutney-mix",
    "name": "Instant Chutney Mix",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Instant Chutney Mix packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/instant-chutney-mix.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 170
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 320
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "kakarakaya-karam",
    "name": "Kakarakaya Karam",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/kakarakaya-karam.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "kandi-karam",
    "name": "Kandi Karam",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/kandi-karam.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "kobbari-karam",
    "name": "Kobbari Karam",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/kobbari-karam.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "masala-karam",
    "name": "Masala Karam",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Masala Karam packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/masala-karam.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 350
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 700
      }
    ]
  },
  {
    "id": "munagaku-karam-podi",
    "name": "Munagaku Karam Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Munagaku Karam Podi packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/munagaku-karam-podi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "nalla-karam-podi",
    "name": "Nalla Karam Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/nalla-karam-podi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "nuvvula-podi",
    "name": "Nuvvula Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Nuvvula Podi packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/nuvvula-podi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "pudhina-podi",
    "name": "Pudhina Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/pudhina-podi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "putnalu-podi",
    "name": "Putnalu Podi",
    "category": "Powders & Podis",
    "flavourProfiles": [
      "Spicy & Tangy",
      "Aromatic & Herbal"
    ],
    "description": "Freshly roasted and stone-ground Putnalu Podi packed with bold homemade aroma. Stir with hot rice and ghee or enjoy alongside soft idli and crisp dosa.",
    "image": "/products/putnalu-podi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 999
      }
    ]
  },
  {
    "id": "ghee-ariselu",
    "name": "Ghee Ariselu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Ghee Ariselu prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/ghee-ariselu.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "ghee-milk-mysoor-pak",
    "name": "Ghee Milk Mysoor Pak",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Ghee Milk Mysoor Pak prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/ghee-milk-mysoor-pak.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 800
      }
    ]
  },
  {
    "id": "ariselu-regular",
    "name": "Ariselu (Regular)",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Ariselu (Regular) prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/ariselu-regular.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "boondhi-achu",
    "name": "Boondhi Achu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Ingredients: Jaggery, Besan, Refined Sunflower Oil, Cashew",
    "image": "/products/boondhi-achu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 150
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "chalimidi",
    "name": "Chalimidi",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/chalimidi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 170
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 320
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 620
      }
    ]
  },
  {
    "id": "dry-fruit-halwa",
    "name": "Dry Fruit Halwa",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Dry Fruit Halwa prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/dry-fruit-halwa.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 999
      }
    ]
  },
  {
    "id": "gavvalu",
    "name": "Gavvalu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Gavvalu prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/gavvalu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 160
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "ghee-nuvvula-ariselu",
    "name": "Ghee Nuvvula Ariselu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional",
      "Healthy & Millet"
    ],
    "description": "Classic homemade Ghee Nuvvula Ariselu prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/ghee-nuvvula-ariselu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 799
      }
    ]
  },
  {
    "id": "gorumitilu",
    "name": "Gorumitilu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Gorumitilu prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/gorumitilu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 130
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 260
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 520
      }
    ]
  },
  {
    "id": "honey",
    "name": "Honey",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional",
      "Healthy & Millet"
    ],
    "description": "Classic homemade Honey prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/honey.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 350
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 700
      },
      {
        "weight": "2Kg",
        "label": "Bulk / Party Pack (2Kg)",
        "price": 1400
      }
    ]
  },
  {
    "id": "kajjikayalu",
    "name": "Kajjikayalu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Kajjikayalu prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/kajjikayalu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 350
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 700
      }
    ]
  },
  {
    "id": "malai-laddu",
    "name": "Malai Laddu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Malai Laddu prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/malai-laddu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 250
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 500
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1000
      }
    ]
  },
  {
    "id": "venna-undalu",
    "name": "Venna Undalu",
    "category": "Sweets",
    "flavourProfiles": [
      "Sweet & Traditional"
    ],
    "description": "Classic homemade Venna Undalu prepared with pure ingredients, balanced sweetness, and rich traditional flavour. Perfect for family gatherings, celebrations, and everyday treats.",
    "image": "/products/venna-undalu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 160
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 320
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "kajju-pakodi",
    "name": "Kajju Pakodi",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Crisp, golden, freshly fried Kajju Pakodi seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/kajju-pakodi.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 320
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 640
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1300
      }
    ]
  },
  {
    "id": "royal-mixture",
    "name": "Royal Mixture",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Crisp, golden, freshly fried Royal Mixture seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/royal-mixture.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 150
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "sakinalu",
    "name": "Sakinalu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory"
    ],
    "description": "Crisp, golden, freshly fried Sakinalu seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/sakinalu.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 175
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 350
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 700
      }
    ]
  },
  {
    "id": "venna-murukulu",
    "name": "Venna Murukulu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory"
    ],
    "description": "Crisp, golden, freshly fried Venna Murukulu seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/venna-murukulu.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 140
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 280
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 560
      }
    ]
  },
  {
    "id": "all-mixture",
    "name": "All Mixture",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Crisp, golden, freshly fried All Mixture seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/all-mixture.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 145
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 290
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 580
      }
    ]
  },
  {
    "id": "atukulu-mixture",
    "name": "Atukulu Mixture",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "As a popular and versatile snack in India, Atukulu mixture offers a delightful blend of textures and flavors. Made from puffed rice, peanuts, and spices, it is a light and crunchy treat....",
    "image": "/products/atukulu-mixture.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 130
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 260
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 520
      }
    ]
  },
  {
    "id": "beetroot-janthikalu",
    "name": "Beetroot Janthikalu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Healthy & Millet"
    ],
    "description": "Ingredients: Besan Flour, Refined Sunflower oil, Salt, Chilli Powder, Curry leaves & Hing",
    "image": "/products/beetroot-janthikalu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 150
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "chakralu",
    "name": "Chakralu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/chakralu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 125
      }
    ]
  },
  {
    "id": "chegodilu",
    "name": "Chegodilu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory"
    ],
    "description": "Crisp, golden, freshly fried Chegodilu seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/chegodilu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 140
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 280
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 560
      }
    ]
  },
  {
    "id": "kajju-masala",
    "name": "Kajju Masala",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/kajju-masala.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 350
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 700
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1400
      }
    ]
  },
  {
    "id": "karam-gavvalu",
    "name": "Karam Gavvalu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Crisp, golden, freshly fried Karam Gavvalu seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/karam-gavvalu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 150
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "minapa-chakralu",
    "name": "Minapa Chakralu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory"
    ],
    "description": "Crisp, golden, freshly fried Minapa Chakralu seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/minapa-chakralu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 150
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 280
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 560
      }
    ]
  },
  {
    "id": "palli-peanut-pakodi",
    "name": "Palli (Peanut) Pakodi",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/palli-peanut-pakodi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 155
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 310
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 620
      }
    ]
  },
  {
    "id": "ragi-chakralu-murukulu",
    "name": "Ragi Chakralu/Murukulu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Healthy & Millet"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/ragi-chakralu-murukulu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 150
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      }
    ]
  },
  {
    "id": "ragi-kara-bundhi",
    "name": "Ragi Kara Bundhi",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Crisp, golden, freshly fried Ragi Kara Bundhi seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/ragi-kara-bundhi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 170
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 345
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 690
      }
    ]
  },
  {
    "id": "ribbon-pakoda",
    "name": "Ribbon Pakoda",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Crisp, golden, freshly fried Ribbon Pakoda seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/ribbon-pakoda.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 137
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 275
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 550
      }
    ]
  },
  {
    "id": "roasted-green-peas",
    "name": "Roasted Green Peas",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory"
    ],
    "description": "Crisp, golden, freshly fried Roasted Green Peas seasoned with aromatic spices for an irresistible crunch. An authentic tea-time favourite crafted without shortcuts.",
    "image": "/products/roasted-green-peas.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 125
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 250
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 500
      }
    ]
  },
  {
    "id": "saggubiyyam-chekkalu",
    "name": "Saggubiyyam Chekkalu",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Ingredients: Rice Flour, Sago, Bengal Gram, Ginger, Green Chilli, Butter, Refined Sunflower oil, Curry Leaves & Salt",
    "image": "/products/saggubiyyam-chekkalu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 160
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 320
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 640
      }
    ]
  },
  {
    "id": "sanna-karapusa",
    "name": "Sanna Karapusa",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory"
    ],
    "description": "Ingredients: Besan Flour, Refined Sunflower oil, Salt, Chilli Powder, Curry leaves & Hing",
    "image": "/products/sanna-karapusa.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 130
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 260
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 520
      }
    ]
  },
  {
    "id": "spicy-boondhi",
    "name": "Spicy Boondhi",
    "category": "Savory Snacks",
    "flavourProfiles": [
      "Crispy & Savory",
      "Spicy & Tangy"
    ],
    "description": "Ingredients: Besan, Refined Sunflower Oil, Groundnuts, Cashew, Bengal Gram, Curry Leaves, and Garlic.",
    "image": "/products/spicy-boondhi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 140
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 275
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 550
      }
    ]
  },
  {
    "id": "bellam-sunnunda",
    "name": "Bellam Sunnunda",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Bellam Sunnunda made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/bellam-sunnunda.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 235
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 470
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 900
      }
    ]
  },
  {
    "id": "immunity-dry-fruit-laddu",
    "name": "Immunity Dry Fruit Laddu",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Immunity Dry Fruit Laddu made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/immunity-dry-fruit-laddu.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 350
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 700
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1350
      }
    ]
  },
  {
    "id": "kobbari-laddu",
    "name": "Kobbari Laddu",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Kobbari Laddu made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/kobbari-laddu.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 350
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 700
      }
    ]
  },
  {
    "id": "roasted-makhana-dry-fruits-mix",
    "name": "Roasted Makhana Dry Fruits Mix",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Crispy & Savory"
    ],
    "description": "Wholesome, nutrient-rich Roasted Makhana Dry Fruits Mix made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/roasted-makhana-dry-fruits-mix.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 325
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 650
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1300
      }
    ]
  },
  {
    "id": "flaxseed-avisaginjala-laddu",
    "name": "Flaxseed (Avisaginjala) Laddu",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Flaxseed (Avisaginjala) Laddu made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/flaxseed-avisaginjala-laddu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 235
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 475
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 950
      }
    ]
  },
  {
    "id": "gondh-laddu",
    "name": "Gondh Laddu",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Gondh Laddu made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/gondh-laddu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 350
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 575
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1350
      }
    ]
  },
  {
    "id": "healthy-bite-dry-fruits-nuts-chikki",
    "name": "Healthy Bite (Dry Fruits & Nuts Chikki)",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Healthy Bite (Dry Fruits & Nuts Chikki) made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/healthy-bite-dry-fruits-nuts-chikki.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 350
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 700
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1350
      }
    ]
  },
  {
    "id": "kaju-pakam",
    "name": "Kaju Pakam",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Kaju Pakam made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/kaju-pakam.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 350
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 700
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1400
      }
    ]
  },
  {
    "id": "nuvvulu-sesame-laddu",
    "name": "Nuvvulu (Sesame) Laddu",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/nuvvulu-sesame-laddu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "nuvvulu-chikki",
    "name": "Nuvvulu Chikki",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Nuvvulu Chikki made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/nuvvulu-chikki.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 167
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 325
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 650
      }
    ]
  },
  {
    "id": "oats-peanut-laddu",
    "name": "Oats Peanut Laddu",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Oats Peanut Laddu made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/oats-peanut-laddu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 800
      }
    ]
  },
  {
    "id": "palli-chakki",
    "name": "Palli Chakki",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Wholesome, nutrient-rich Palli Chakki made with handpicked nuts, seeds, millets, and natural sweetness. Delicious guilt-free energy for busy mornings and snack breaks.",
    "image": "/products/palli-chakki.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 163
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 325
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 650
      }
    ]
  },
  {
    "id": "raggi-dry-fruit-laddu",
    "name": "Raggi Dry Fruit Laddu",
    "category": "Healthy Snacks",
    "flavourProfiles": [
      "Healthy & Millet",
      "Sweet & Traditional"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/raggi-dry-fruit-laddu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 235
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 470
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 940
      }
    ]
  },
  {
    "id": "abc-dryfruit-malt-powder",
    "name": "ABC Dryfruit Malt Powder",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet"
    ],
    "description": "Convenient, nourishing ABC Dryfruit Malt Powder thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/abc-dryfruit-malt-powder.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 650
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 1200
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 2300
      }
    ]
  },
  {
    "id": "sprouted-ragi-java-mix",
    "name": "Sprouted Ragi Java Mix",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet",
      "Aromatic & Herbal"
    ],
    "description": "Convenient, nourishing Sprouted Ragi Java Mix thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/sprouted-ragi-java-mix.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 180
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 360
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 700
      }
    ]
  },
  {
    "id": "abc-a-powder",
    "name": "ABC-A Powder",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet"
    ],
    "description": "Convenient, nourishing ABC-A Powder thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/abc-a-powder.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 499
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 999
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1900
      }
    ]
  },
  {
    "id": "hot-java-mix",
    "name": "Hot Java Mix",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet"
    ],
    "description": "Convenient, nourishing Hot Java Mix thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/hot-java-mix.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 220
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 440
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 880
      }
    ]
  },
  {
    "id": "jonna-moringa-dosa-premix",
    "name": "Jonna Moringa Dosa Premix",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet",
      "Aromatic & Herbal"
    ],
    "description": "Convenient, nourishing Jonna Moringa Dosa Premix thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/jonna-moringa-dosa-premix.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 800
      }
    ]
  },
  {
    "id": "jonna-moringa-idly-premix",
    "name": "Jonna Moringa Idly Premix",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet",
      "Aromatic & Herbal"
    ],
    "description": "Convenient, nourishing Jonna Moringa Idly Premix thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/jonna-moringa-idly-premix.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 800
      }
    ]
  },
  {
    "id": "ragi-beetroot-dosa-premix",
    "name": "Ragi Beetroot Dosa Premix",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet",
      "Aromatic & Herbal"
    ],
    "description": "Convenient, nourishing Ragi Beetroot Dosa Premix thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/ragi-beetroot-dosa-premix.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 800
      }
    ]
  },
  {
    "id": "ragi-beetroot-idly-premix",
    "name": "Ragi Beetroot Idly Premix",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet",
      "Aromatic & Herbal"
    ],
    "description": "Convenient, nourishing Ragi Beetroot Idly Premix thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/ragi-beetroot-idly-premix.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 800
      }
    ]
  },
  {
    "id": "sprouted-multi-millet-moringa-chapathi",
    "name": "Sprouted Multi Millet Moringa Chapathi",
    "category": "Healthy Premixes",
    "flavourProfiles": [
      "Healthy & Millet",
      "Aromatic & Herbal"
    ],
    "description": "Convenient, nourishing Sprouted Multi Millet Moringa Chapathi thoughtfully blended from wholesome grains and natural ingredients. Prepare warm, hearty, homemade breakfasts and drinks in minutes.",
    "image": "/products/sprouted-multi-millet-moringa-chapathi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 300
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 600
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 999
      }
    ]
  },
  {
    "id": "garam-masala",
    "name": "Garam Masala",
    "category": "Spices & Masalas",
    "flavourProfiles": [
      "Aromatic & Herbal",
      "Spicy & Tangy"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/garam-masala.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 340
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 660
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 1250
      }
    ]
  },
  {
    "id": "red-chilly-powder-guntur-karam",
    "name": "Red Chilly Powder (Guntur Karam)",
    "category": "Spices & Masalas",
    "flavourProfiles": [
      "Aromatic & Herbal",
      "Spicy & Tangy"
    ],
    "description": "Pure, freshly ground Red Chilly Powder (Guntur Karam) sourced for rich colour, bold aroma, and genuine homemade depth. Elevates curries, fries, biryanis, and everyday Indian cooking.",
    "image": "/products/red-chilly-powder-guntur-karam.jpg",
    "preOrder": false,
    "popular": true,
    "variants": [
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 300
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 600
      },
      {
        "weight": "2Kg",
        "label": "Bulk / Party Pack (2Kg)",
        "price": 1200
      }
    ]
  },
  {
    "id": "biryani-masala",
    "name": "Biryani Masala",
    "category": "Spices & Masalas",
    "flavourProfiles": [
      "Aromatic & Herbal",
      "Spicy & Tangy"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/biryani-masala.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "150g",
        "label": "Trial / Regular Pack (150g)",
        "price": 200
      },
      {
        "weight": "300g",
        "label": "Family Pack (300g)",
        "price": 380
      }
    ]
  },
  {
    "id": "dhaniya-powder",
    "name": "Dhaniya Powder",
    "category": "Spices & Masalas",
    "flavourProfiles": [
      "Aromatic & Herbal"
    ],
    "description": "Authentic homemade taste with quality ingredients — crafted for rich flavor and freshness in every bite.",
    "image": "/products/dhaniya-powder.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 200
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 400
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "ginger-garlic-paste",
    "name": "Ginger Garlic Paste",
    "category": "Spices & Masalas",
    "flavourProfiles": [
      "Aromatic & Herbal"
    ],
    "description": "Pure, freshly ground Ginger Garlic Paste sourced for rich colour, bold aroma, and genuine homemade depth. Elevates curries, fries, biryanis, and everyday Indian cooking.",
    "image": "/products/ginger-garlic-paste.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 187
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 375
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 750
      }
    ]
  },
  {
    "id": "sambar-podi",
    "name": "Sambar Podi",
    "category": "Spices & Masalas",
    "flavourProfiles": [
      "Aromatic & Herbal"
    ],
    "description": "Pure, freshly ground Sambar Podi sourced for rich colour, bold aroma, and genuine homemade depth. Elevates curries, fries, biryanis, and everyday Indian cooking.",
    "image": "/products/sambar-podi.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "150g",
        "label": "Trial / Regular Pack (150g)",
        "price": 180
      },
      {
        "weight": "300g",
        "label": "Family Pack (300g)",
        "price": 340
      }
    ]
  },
  {
    "id": "turmeric-powder-duggirala-pasupu",
    "name": "Turmeric Powder (Duggirala Pasupu)",
    "category": "Spices & Masalas",
    "flavourProfiles": [
      "Aromatic & Herbal"
    ],
    "description": "Pure, freshly ground Turmeric Powder (Duggirala Pasupu) sourced for rich colour, bold aroma, and genuine homemade depth. Elevates curries, fries, biryanis, and everyday Indian cooking.",
    "image": "/products/turmeric-powder-duggirala-pasupu.jpg",
    "preOrder": false,
    "popular": false,
    "variants": [
      {
        "weight": "250g",
        "label": "Trial / Regular Pack (250g)",
        "price": 130
      },
      {
        "weight": "500g",
        "label": "Family Pack (500g)",
        "price": 260
      },
      {
        "weight": "1Kg",
        "label": "Value / Celebration Pack (1Kg)",
        "price": 520
      }
    ]
  }
];
