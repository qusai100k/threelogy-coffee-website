export type MenuCategoryId =
  | "breakfast-brunch"
  | "main-courses"
  | "pasta"
  | "burgers-sandwiches"
  | "light-bites"
  | "hot-coffee"
  | "iced-coffee"
  | "non-coffee"
  | "tea-refreshments"
  | "desserts";

export interface MenuCategory {
  id: MenuCategoryId;
  labelId: string;
  labelEn: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  descriptionId: string;
  descriptionEn: string;
  priceIdr: number | null;
  isSignature?: boolean;
  isTopPick?: boolean;
  dietary?: string[];
  image?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "breakfast-brunch", labelId: "Sarapan & Brunch", labelEn: "Breakfast & Brunch" },
  { id: "main-courses", labelId: "Hidangan Utama", labelEn: "Main Courses" },
  { id: "pasta", labelId: "Pasta", labelEn: "Pasta" },
  { id: "burgers-sandwiches", labelId: "Burger & Roti Lapis", labelEn: "Burgers & Sandwiches" },
  { id: "light-bites", labelId: "Camilan Ringan", labelEn: "Light Bites" },
  { id: "hot-coffee", labelId: "Kopi Panas", labelEn: "Hot Coffee" },
  { id: "iced-coffee", labelId: "Kopi Dingin", labelEn: "Iced Coffee" },
  { id: "non-coffee", labelId: "Non-Kopi", labelEn: "Non-Coffee Drinks" },
  { id: "tea-refreshments", labelId: "Teh & Minuman Segar", labelEn: "Tea & Refreshments" },
  { id: "desserts", labelId: "Pencuci Mulut & Bowl", labelEn: "Desserts" },
];

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast & Brunch
  {
    id: "shakshuka",
    name: "Shakshuka",
    category: "breakfast-brunch",
    descriptionId:
      "Hidangan brunch favorit tamu: telur yang dimasak dalam saus tomat berbumbu hangat, disajikan dengan roti panggang.",
    descriptionEn:
      "A beloved guest favorite for breakfast and brunch: poached eggs in spiced tomato sauce served with toasted bread.",
    priceIdr: null,
    isSignature: true,
    dietary: ["Vegetarian"],
  },
  {
    id: "full-brekky",
    name: "Full Brekky!",
    category: "breakfast-brunch",
    descriptionId:
      "Jamur dengan truffle oil, roti gandum panggang, sosis sapi, smoked beef, hashbrown, dan tomat panggang.",
    descriptionEn:
      "Truffle-oil sautéed mushrooms, toasted whole wheat bread, beef sausage, smoked beef, hashbrown, and grilled tomato.",
    priceIdr: 89000,
    isTopPick: true,
  },
  {
    id: "good-morning-melbourne",
    name: "Good Morning Melbourne",
    category: "breakfast-brunch",
    descriptionId:
      "Croissant mentega panggang dengan omelet dan smoked beef, disajikan dengan salad, jamur truffle, dan sosis sapi.",
    descriptionEn:
      "Toasted butter croissant with omelette and smoked beef, served with side salad, truffle mushrooms, and beef sausage.",
    priceIdr: 89000,
  },

  // Main Courses
  {
    id: "sg-salted-egg-chicken",
    name: "SG Inspired Salted Egg Chicken",
    category: "main-courses",
    descriptionId:
      "Ayam renyah dengan saus telur asin, telur mata sapi, nasi hangat, dan bayam krispi.",
    descriptionEn:
      "Crispy chicken in rich salted egg sauce served with sunny side up egg, steamed rice, and crispy spinach.",
    priceIdr: 85000,
    isTopPick: true,
  },
  {
    id: "gwens-favorite-chicken",
    name: "Gwens Favorite Chicken",
    category: "main-courses",
    descriptionId:
      "Ayam goreng marinasi buttermilk disajikan dengan pomme puree dan saus reduksi veal serta jamur.",
    descriptionEn:
      "Buttermilk-marinated fried chicken served with pomme puree and veal mushroom reduction sauce.",
    priceIdr: 83200,
    isTopPick: true,
  },
  {
    id: "grilled-chicken-shoyu-don",
    name: "Grilled Chicken Shoyu Don",
    category: "main-courses",
    descriptionId:
      "Paha ayam panggang dengan saus shoyu buatan sendiri, salad wijen Jepang, dan telur mata sapi.",
    descriptionEn:
      "Grilled chicken thigh with homemade shoyu sauce, Japanese sesame salad, and sunny side up egg.",
    priceIdr: 83000,
  },
  {
    id: "grilled-romesco-chicken",
    name: "Grilled Romesco Chicken",
    category: "main-courses",
    descriptionId:
      "Ayam panggang marinasi saus Romesco dengan baby potato dan baby carrot tumis mentega bawang putih.",
    descriptionEn:
      "Grilled chicken marinated in Romesco sauce with garlic-butter sautéed baby potatoes and baby carrots.",
    priceIdr: 101400,
  },
  {
    id: "chicken-kiev",
    name: "Chicken Kiev",
    category: "main-courses",
    descriptionId:
      "Dada ayam tanpa tulang berisi garlic butter, disajikan dengan mashed potato, salad segar, dan saus demiglace.",
    descriptionEn:
      "Boneless chicken breast rolled around cold garlic butter, served with mashed potato, fresh mix salad, and demiglace sauce.",
    priceIdr: 98250,
  },
  {
    id: "ayam-sambal-matah-limau",
    name: "Ayam Sambal Matah Limau",
    category: "main-courses",
    descriptionId:
      "Ayam renyah double-breaded disajikan dengan sambal matah segar dan emping melinjo.",
    descriptionEn:
      "Double-breaded crispy chicken served with fresh Balinese-style sambal matah and melinjo crackers.",
    priceIdr: 75980,
  },
  {
    id: "lidah-sapi-sambal-hijau",
    name: "Lidah Sapi Sambal Hijau",
    category: "main-courses",
    descriptionId:
      "Lidah sapi sous-vide lembut disajikan dengan telur mata sapi dan sambal ijo buatan sendiri.",
    descriptionEn:
      "Tender sous-vide beef tongue served with sunny side up egg and homemade green chili sambal.",
    priceIdr: 89080,
  },
  {
    id: "smoked-brisket-fried-rice",
    name: "Smoked Brisket Fried Rice",
    category: "main-courses",
    descriptionId:
      "Nasi goreng bumbu spesial dengan smoked brisket buatan sendiri, telur mata sapi, dan acar.",
    descriptionEn:
      "Homemade smoked brisket fried rice with house seasoning, sunny side up egg, and pickles.",
    priceIdr: 85150,
  },
  {
    id: "aunties-fried-rice",
    name: "Aunties Fried Rice",
    category: "main-courses",
    descriptionId:
      "Nasi goreng klasik ala resep rumahan dengan telur mata sapi, kerupuk udang, dan acar.",
    descriptionEn:
      "Hearty home-style fried rice served with sunny side up egg, shrimp crackers, and pickles.",
    priceIdr: 72050,
  },
  {
    id: "kampoeng-fried-rice",
    name: "Kampoeng Style Fried Rice",
    category: "main-courses",
    descriptionId:
      "Nasi goreng tradisional dengan pasta ebi, potongan ayam, dan telur.",
    descriptionEn:
      "Traditional Indonesian fried rice with reduced ebi paste, chicken, and egg.",
    priceIdr: 72050,
  },
  {
    id: "caesar-chicken-salad",
    name: "Caesar Chicken Salad",
    category: "main-courses",
    descriptionId:
      "Sayuran hijau segar dengan saus Caesar klasik, telur setengah matang, dan ayam panggang.",
    descriptionEn:
      "Fresh greens with classic Caesar dressing, half-boiled egg, and grilled chicken.",
    priceIdr: 78000,
  },

  // Pasta
  {
    id: "classic-carbonara-spaghetti",
    name: "Classic Carbonara Spaghetti",
    category: "pasta",
    descriptionId:
      "Spaghetti saus krim gurih dengan smoked beef, keju parmesan, dan bumbu Italia.",
    descriptionEn:
      "Creamy spaghetti with smoked beef, parmesan cheese, and Italian seasoning.",
    priceIdr: 83000,
    isSignature: true,
  },
  {
    id: "aglio-olio-pasta",
    name: "Aglio Olio Pasta",
    category: "pasta",
    descriptionId:
      "Pasta tumis bawang putih dan cabai yang dipadukan dengan smoked beef—gurih dan pedas yang pas.",
    descriptionEn:
      "Garlic and chili-infused pasta tossed with smoked beef for a savory, spicy kick.",
    priceIdr: 83000,
    isSignature: true,
  },
  {
    id: "ragu-rigatoni-pasta",
    name: "Ragu Rigatoni Pasta",
    category: "pasta",
    descriptionId:
      "Pasta rigatoni dengan saus krim dan ragu daging tomat yang dimasak perlahan hampir 7 jam.",
    descriptionEn:
      "Rigatoni pasta paired with cream sauce and slow-simmered 7-hour tomato beef ragu.",
    priceIdr: 84000,
  },
  {
    id: "bolognese-ragu-pasta",
    name: "Bolognese Ragu Pasta",
    category: "pasta",
    descriptionId:
      "Reduksi bolognese ala Italia buatan sendiri dengan zaitun hitam dan parutan keju parmesan.",
    descriptionEn:
      "Housemade Italian bolognese reduction topped with black olives and shaved parmesan.",
    priceIdr: 88400,
  },
  {
    id: "basil-pesto-pasta",
    name: "Basil Pesto Pasta",
    category: "pasta",
    descriptionId:
      "Saus basil pesto segar buatan sendiri disajikan dengan ayam panggang.",
    descriptionEn:
      "Homemade fresh basil pesto pasta served with tender grilled chicken.",
    priceIdr: 88400,
  },
  {
    id: "chicken-parmigiana-penne",
    name: "Chicken Parmigiana Penne",
    category: "pasta",
    descriptionId:
      "Penne saus krim herba dengan chicken milanese renyah, saus tomat, keju mozzarella, dan salad.",
    descriptionEn:
      "Herbed cream penne served with crispy chicken milanese, tomato reduction, mozzarella, and fresh mix salad.",
    priceIdr: 89080,
  },
  {
    id: "pasta-alla-bolognese",
    name: "Pasta Alla Bolognese",
    category: "pasta",
    descriptionId:
      "Spaghetti dengan saus daging bolognese dan taburan keju Parmigiano Reggiano.",
    descriptionEn:
      "Spaghetti tossed in classic bolognese meat sauce and topped with Parmigiano Reggiano.",
    priceIdr: 72050,
  },

  // Burgers & Sandwiches
  {
    id: "barbeque-melt-burger",
    name: "Barbeque Melt Burger",
    category: "burgers-sandwiches",
    descriptionId:
      "Roti burger dengan daging sapi cincang Australia marinasi, saus BBQ slow-reduction, telur mata sapi, dan kentang goreng.",
    descriptionEn:
      "Juicy marinated Australian minced beef patty, slow-reduction BBQ sauce, sunny side up egg, and french fries.",
    priceIdr: 96000,
    isSignature: true,
  },
  {
    id: "american-classic-cheese-burger",
    name: "American Classic Cheese Burger",
    category: "burgers-sandwiches",
    descriptionId:
      "Patty sapi juicy, roti brioche panggang, garlic aioli, cheddar merah Amerika, bawang karamel, salad, dan kentang goreng.",
    descriptionEn:
      "Juicy beef patty on toasted brioche bun with garlic aioli, American red cheddar, caramelized onion, fresh salad, and fries.",
    priceIdr: 96000,
    isTopPick: true,
  },
  {
    id: "basil-pesto-sourdough",
    name: "Basil Pesto Chicken Sourdough Sandwich",
    category: "burgers-sandwiches",
    descriptionId:
      "Roti sourdough buatan sendiri dengan saus pesto, ayam krispi, jamur tumis, keju mozzarella, salad, dan keripik truffle.",
    descriptionEn:
      "Homemade sourdough sandwich with pesto sauce, breaded chicken, sautéed mushrooms, mozzarella, mix salad, and truffle chips.",
    priceIdr: 89080,
  },
  {
    id: "truffle-sourdough-grilled-cheese",
    name: "Truffle Sourdough Grilled Cheese & Tomato Soup",
    category: "burgers-sandwiches",
    descriptionId:
      "Roti sourdough panggang isi mozzarella dan cheddar dengan truffle oil, disajikan bersama sup tomat berbumbu.",
    descriptionEn:
      "Homemade sourdough grilled with mozzarella, cheddar, and truffle oil, served with spiced tomato soup and salad.",
    priceIdr: 75980,
    dietary: ["Vegetarian"],
  },

  // Light Bites
  {
    id: "truffle-parmesan-fries",
    name: "Truffle Parmesan Fries",
    category: "light-bites",
    descriptionId:
      "Kentang goreng renyah berbalut minyak truffle aromatik dan taburan keju parmesan.",
    descriptionEn:
      "Crispy golden fries tossed with aromatic truffle oil and grated parmesan cheese.",
    priceIdr: 58000,
    dietary: ["Vegetarian"],
  },
  {
    id: "spicy-chicken-karage",
    name: "Spicy Chicken Karage",
    category: "light-bites",
    descriptionId:
      "Ayam goreng tepung pedas renyah disajikan dengan saus spicy mayo.",
    descriptionEn:
      "Crispy spicy-battered chicken bites served with house spicy mayo dip.",
    priceIdr: 76000,
  },
  {
    id: "fish-and-frites",
    name: "Fish And Frites",
    category: "light-bites",
    descriptionId:
      "Ikan dori goreng tepung renyah disajikan bersama onion ring dan truffle fries.",
    descriptionEn:
      "Deep-fried crispy dory fillet served with onion rings and truffle fries.",
    priceIdr: 96000,
    isTopPick: true,
  },

  // Hot Coffee
  {
    id: "picollo",
    name: "Picollo",
    category: "hot-coffee",
    descriptionId:
      "Ristretto espresso shot dengan 100 ml susu—karakter kopi kuat dengan sentuhan susu yang tipis.",
    descriptionEn:
      "Ristretto espresso shot with 100 ml steamed milk for a bold coffee profile with silky texture.",
    priceIdr: 44000,
  },
  {
    id: "ristretto-magic",
    name: "Ristretto Magic (Hot)",
    category: "hot-coffee",
    descriptionId:
      "Double ristretto espresso berpadu dengan susu hangat ala Melbourne.",
    descriptionEn:
      "Double ristretto espresso poured over steamed milk in classic Melbourne style.",
    priceIdr: 45850,
  },
  {
    id: "flat-white",
    name: "Flat White",
    category: "hot-coffee",
    descriptionId:
      "Single shot espresso dengan microfoam susu yang lembut—rasa kopi tetap dominan.",
    descriptionEn:
      "Single shot espresso with velvety microfoam milk where the espresso character leads.",
    priceIdr: 44000,
  },
  {
    id: "cappuccino",
    name: "Cappuccino (Hot / Ice)",
    category: "hot-coffee",
    descriptionId:
      "Single shot espresso menggunakan blend atau single origin musiman dengan foam susu yang creamy.",
    descriptionEn:
      "Single shot espresso crafted from seasonal blend or single-origin beans with thick creamy foam.",
    priceIdr: 44000,
    isTopPick: true,
  },
  {
    id: "cafe-latte",
    name: "Latte (Hot / Ice)",
    category: "hot-coffee",
    descriptionId:
      "Single shot espresso dengan susu lembut—seimbang, halus, dan nyaman dinikmati kapan saja.",
    descriptionEn:
      "Single shot espresso with steamed milk—smooth, milk-forward, with a balanced espresso finish.",
    priceIdr: 49000,
  },
  {
    id: "americano",
    name: "Americano (Hot / Ice)",
    category: "hot-coffee",
    descriptionId:
      "Espresso dengan air panas dalam rasio seimbang untuk karakter kopi hitam yang bersih dan mantap.",
    descriptionEn:
      "Espresso diluted with hot water at a balanced ratio for a clean, bold black coffee.",
    priceIdr: 44000,
  },
  {
    id: "filter-coffee",
    name: "Filter Coffee",
    category: "hot-coffee",
    descriptionId:
      "Kopi seduh manual menggunakan biji pilihan musiman (seasonal beans).",
    descriptionEn:
      "Hand-poured manual brew coffee featuring rotating seasonal filter beans.",
    priceIdr: 52000,
  },
  {
    id: "dark-mocha",
    name: "Dark Mocha (Hot / Ice)",
    category: "hot-coffee",
    descriptionId:
      "Single shot espresso, cokelat buatan sendiri, dan susu froth dengan karakter cokelat yang pekat.",
    descriptionEn:
      "Single shot espresso blended with housemade dark chocolate and frothed milk.",
    priceIdr: 52000,
  },

  // Iced Coffee
  {
    id: "baileys-latte-cream",
    name: "Baileys Latte Cream",
    category: "iced-coffee",
    descriptionId:
      "Kopi signature kami: tekstur creamy yang lembut dengan aroma Baileys yang menonjol dan rasa kopi yang tetap kuat.",
    descriptionEn:
      "Our signature coffee drink: velvety creamy texture with distinct Baileys-style notes and a bold espresso backbone.",
    priceIdr: 57000,
    isSignature: true,
  },
  {
    id: "butterscotch-creme-latte",
    name: "Butterscotch Creme Latte",
    category: "iced-coffee",
    descriptionId:
      "Espresso dengan sirup butterscotch buatan sendiri, diberi taburan remah biskuit dan salted cream.",
    descriptionEn:
      "Espresso with homemade butterscotch syrup, topped with cookie crumbs and salted cream.",
    priceIdr: 58950,
  },
  {
    id: "pistachio-einspanner",
    name: "Pistachio Einspanner",
    category: "iced-coffee",
    descriptionId:
      "Perpaduan espresso, susu dingin, dan krim pistachio yang lembut di atasnya.",
    descriptionEn:
      "Chilled espresso and milk crowned with smooth, nutty pistachio cream.",
    priceIdr: 58950,
  },
  {
    id: "mont-blanc",
    name: "Mont Blanc",
    category: "iced-coffee",
    descriptionId:
      "Cold brew coffee infusi pala dan cokelat, disempurnakan dengan krim spesial di atasnya.",
    descriptionEn:
      "Cold brew coffee infused with nutmeg and chocolate notes, finished with special cold cream.",
    priceIdr: 58950,
  },
  {
    id: "coconut-cold-foam-latte",
    name: "Coconut Cold Foam Latte",
    category: "iced-coffee",
    descriptionId:
      "Sirup gula aren, espresso, santan kelapa, coconut cold foam, dan taburan kelapa panggang.",
    descriptionEn:
      "Palm sugar syrup, espresso, coconut milk, coconut cold foam, and toasted coconut flakes.",
    priceIdr: 58950,
  },
  {
    id: "avocado-creme-latte",
    name: "Avocado Creme Latte",
    category: "iced-coffee",
    descriptionId:
      "Alpukat segar, susu, dark chocolate cold foam, es krim vanila, dan espresso.",
    descriptionEn:
      "Fresh avocado, milk, dark chocolate cold foam, vanilla ice cream, and espresso.",
    priceIdr: 65500,
  },
  {
    id: "cloud-foam-matcha",
    name: "Cloud Foam Matcha",
    category: "iced-coffee",
    descriptionId:
      "Perpaduan espresso, susu segar, dan foam matcha buatan sendiri.",
    descriptionEn:
      "Espresso layered with fresh milk and homemade whipped matcha cloud foam.",
    priceIdr: 58950,
    isTopPick: true,
  },
  {
    id: "ice-latte",
    name: "Ice Latte",
    category: "iced-coffee",
    descriptionId:
      "Espresso dan susu segar dingin tanpa gula tambahan—bersih dan menyegarkan.",
    descriptionEn:
      "Chilled espresso and fresh milk (unsweetened)—clean and refreshing.",
    priceIdr: 48000,
  },
  {
    id: "caramel-brulle-latte",
    name: "Caramel Brulle Latte",
    category: "iced-coffee",
    descriptionId:
      "Kopi infusi karamel dengan lapisan karamel brulle di atasnya.",
    descriptionEn:
      "Caramel-infused iced coffee finished with a caramelized brulee topping.",
    priceIdr: 54000,
  },
  {
    id: "vanilla-ice-cream-latte",
    name: "Vanilla Ice Cream Latte",
    category: "iced-coffee",
    descriptionId:
      "Kopi infusi vanila dengan satu scoop es krim vanila di atasnya.",
    descriptionEn:
      "Vanilla-infused iced coffee topped with a scoop of vanilla ice cream.",
    priceIdr: 54000,
  },
  {
    id: "affogato",
    name: "Affogato",
    category: "iced-coffee",
    descriptionId:
      "Es krim vanila lembut disiram satu shot espresso panas.",
    descriptionEn:
      "Creamy vanilla ice cream drowned in a fresh hot shot of espresso.",
    priceIdr: 52400,
  },
  {
    id: "coffee-filter-ice",
    name: "Coffee Filter (Ice)",
    category: "iced-coffee",
    descriptionId:
      "Japanese-style iced filter coffee menggunakan biji seasonal filter beans.",
    descriptionEn:
      "Japanese-style iced pour-over brewed directly over ice with seasonal filter beans.",
    priceIdr: 52000,
  },
  {
    id: "espresso-tonic-coffee",
    name: "Espresso Tonic Coffee",
    category: "iced-coffee",
    descriptionId:
      "Sirup tonik buatan sendiri, soda segar, dan espresso.",
    descriptionEn:
      "Handmade tonic syrup, sparkling soda, and a bright shot of espresso.",
    priceIdr: 52400,
  },

  // Non-Coffee Drinks
  {
    id: "seasalt-matcha",
    name: "Seasalt Matcha",
    category: "non-coffee",
    descriptionId:
      "Craft matcha dengan susu dan sea salt foam buatan sendiri.",
    descriptionEn:
      "Craft matcha paired with fresh milk and homemade sea salt cream foam.",
    priceIdr: 62880,
  },
  {
    id: "strawberry-matcha",
    name: "Strawberry Matcha",
    category: "non-coffee",
    descriptionId:
      "Craft matcha, susu segar, dan puree stroberi buatan sendiri.",
    descriptionEn:
      "Craft matcha layered with fresh milk and homemade strawberry puree.",
    priceIdr: 58950,
  },
  {
    id: "classic-matcha-latte",
    name: "Classic Matcha Latte (Hot / Ice)",
    category: "non-coffee",
    descriptionId:
      "Craft matcha berkualitas berpadu dengan susu segar yang lembut.",
    descriptionEn:
      "Quality craft matcha whisked with smooth steamed or chilled milk.",
    priceIdr: 52400,
  },
  {
    id: "classic-chocolate",
    name: "Classic Chocolate (Hot / Ice)",
    category: "non-coffee",
    descriptionId:
      "Dark chocolate asal Sumatra berpadu dengan susu racikan spesial kami.",
    descriptionEn:
      "Sumatra-origin dark chocolate blended with our house special milk.",
    priceIdr: 58950,
  },
  {
    id: "dubai-pistachio-creme",
    name: "Dubai Pistachio Creme",
    category: "non-coffee",
    descriptionId:
      "Cokelat hitam, susu, krim pistachio, dan taburan remah pistachio asli.",
    descriptionEn:
      "Dark chocolate, milk, rich pistachio creme, topped with real pistachio crumb.",
    priceIdr: 58950,
  },
  {
    id: "coconut-cloud-smoothie",
    name: "Coconut Cloud",
    category: "non-coffee",
    descriptionId:
      "Smoothie pisang, alpukat, nanas, oat milk, santan, dan yoghurt.",
    descriptionEn:
      "Creamy blend of banana, avocado, pineapple, oat milk, coconut milk, and yoghurt.",
    priceIdr: 62880,
  },
  {
    id: "red-royale",
    name: "Red Royale",
    category: "non-coffee",
    descriptionId:
      "Jus segar campuran mangga, buah naga, dan air kelapa murni.",
    descriptionEn:
      "Fresh blend of mango, dragon fruit, and pure coconut water.",
    priceIdr: 62880,
  },

  // Tea & Refreshments
  {
    id: "minty-watermelon",
    name: "Minty Watermelon",
    category: "tea-refreshments",
    descriptionId:
      "Cold-pressed juice semangka segar dengan daun mint liar yang menyegarkan.",
    descriptionEn:
      "Cold-pressed fresh watermelon juice infused with wild mint—crisp and revitalizing.",
    priceIdr: 57000,
    isSignature: true,
    dietary: ["Cold-Pressed"],
  },
  {
    id: "skinny-honey",
    name: "Skinny Honey",
    category: "tea-refreshments",
    descriptionId:
      "Cold-pressed kale, lemon, madu hutan, dan nanas segar.",
    descriptionEn:
      "Cold-pressed blend of kale, lemon, wild honey, and fresh pineapple.",
    priceIdr: 57000,
    dietary: ["Cold-Pressed"],
  },
  {
    id: "c-booster",
    name: "C Booster",
    category: "tea-refreshments",
    descriptionId:
      "Perasan dua jenis jeruk: Valencia Orange dan Sunkist Orange dalam satu gelas.",
    descriptionEn:
      "Valencia orange and Sunkist orange cold-pressed together for an extra Vitamin C boost.",
    priceIdr: 57000,
    dietary: ["Cold-Pressed"],
  },
  {
    id: "ice-lychee-tea",
    name: "Ice Lychee Tea",
    category: "tea-refreshments",
    descriptionId:
      "Es teh manis segar disajikan dengan buah leci utuh.",
    descriptionEn:
      "Chilled house iced tea served with whole sweet lychee fruit.",
    priceIdr: 45000,
  },
  {
    id: "peach-tea",
    name: "Peach Tea",
    category: "tea-refreshments",
    descriptionId:
      "Teh seduh dingin berpadu dengan puree buah persik.",
    descriptionEn:
      "Refreshing iced tea infused with natural peach puree.",
    priceIdr: 45000,
  },
  {
    id: "tropical-fruit-punch-tea",
    name: "Tropical Fruit Punch Tea",
    category: "tea-refreshments",
    descriptionId:
      "Sorbet stroberi, lemon segar, madu, puree semangka, dan teh.",
    descriptionEn:
      "Strawberry sorbet, fresh lemon, honey, watermelon puree, and brewed tea.",
    priceIdr: 45000,
  },
  {
    id: "hibiscus-honey-aloe-tea",
    name: "Hibiscus Honey Aloe Tea",
    category: "tea-refreshments",
    descriptionId:
      "Teh hibiscus kocok dengan madu hutan dan lidah buaya.",
    descriptionEn:
      "Shaken hibiscus tea sweetened with wild honey and aloe.",
    priceIdr: 45000,
  },
  {
    id: "watermelon-lemonade-fizz",
    name: "Watermelon Lemonade Fizz",
    category: "tea-refreshments",
    descriptionId:
      "Puree semangka asli, ekstrak lemon, soda, dan teh bunga telang alami.",
    descriptionEn:
      "Real watermelon puree, lemon extract, sparkling soda, and natural butterfly pea flower tea.",
    priceIdr: 45850,
  },

  // Desserts
  {
    id: "buttermilk-churros",
    name: "Buttermilk Churros",
    category: "desserts",
    descriptionId:
      "Churros renyah ala Spanyol disajikan hangat dengan saus coffee caramel reduction.",
    descriptionEn:
      "Crispy, warm Spanish-style buttermilk churros served with house coffee caramel reduction sauce.",
    priceIdr: 58000,
    isTopPick: true,
    dietary: ["Vegetarian"],
  },
  {
    id: "waffle-your-way",
    name: "Waffle Your Way",
    category: "desserts",
    descriptionId:
      "Wafel vanila hangat disajikan dengan saus kopi buatan sendiri dan es krim vanila.",
    descriptionEn:
      "Warm vanilla waffle served with homemade coffee sauce and vanilla ice cream.",
    priceIdr: 82000,
    dietary: ["Vegetarian"],
  },
  {
    id: "purple-kiss-bowl",
    name: "PURPLE Kiss Smoothie Bowl",
    category: "desserts",
    descriptionId:
      "Smoothie bowl buah naga, pisang, stroberi, chia seed, granola, dan potongan buah segar.",
    descriptionEn:
      "Dragon fruit, banana, and strawberry smoothie bowl topped with chia seeds, granola, and fresh fruits.",
    priceIdr: 74000,
    isTopPick: true,
    dietary: ["Vegetarian"],
  },
  {
    id: "island-paradise-bowl",
    name: "Island Paradise Smoothie Bowl",
    category: "desserts",
    descriptionId:
      "Smoothie bowl nanas, pisang, mangga, chia seed, granola, dan buah segar.",
    descriptionEn:
      "Tropical pineapple, banana, and mango smoothie bowl topped with chia seeds, granola, and fresh fruits.",
    priceIdr: 74000,
    dietary: ["Vegetarian"],
  },
];

export function formatIdr(price: number): string {
  return `Rp ${price.toLocaleString("id-ID")}`;
}
