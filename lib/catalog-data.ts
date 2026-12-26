export type CollectionSlug =
  | "whole-spices"
  | "stone-ground"
  | "signature-blends"
  | "ready-to-cook"
  | "kitchen-staples"
  | "seasonings";

export type CollectionRouteSlug = CollectionSlug | "shop-all";

export type Collection = {
  slug: CollectionSlug;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  tone: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: CollectionSlug;
  price: number;
  mrp?: number;
  weight: string;
  meta?: string;
  tag?: string;
  rating: number;
  reviews: number;
  image: string;
  imageAlt: string;
  short: string;
  description: string;
  notes: string[];
  heat: 0 | 1 | 2 | 3;
  usage: string;
  ingredients: string;
  bestseller?: boolean;
  deal?: boolean;
};

export const FREE_DELIVERY_THRESHOLD = 999;
export const DELIVERY_FEE = 49;

export function formatPrice(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function discountPercent(product: Pick<Product, "price" | "mrp">) {
  if (!product.mrp || product.mrp <= product.price) return 0;
  return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

export const HEAT_LABELS: Record<Product["heat"], string> = {
  0: "No heat · pure aroma",
  1: "Gentle warmth",
  2: "Medium heat",
  3: "Bold heat",
};

export const collections: Collection[] = [
  {
    slug: "whole-spices",
    index: "01",
    title: "Whole Spices",
    shortTitle: "Whole spices",
    tagline: "Sun-dried, hand-sorted, full of oil",
    description:
      "Pods, seeds, bark and threads bought in season from growers we know. Nothing pre-ground, nothing tired — just whole spices with their natural oils still locked in, ready for your kadhai.",
    image: "/images/spice-whole.jpg",
    imageAlt:
      "Whole Indian spices, ginger, garlic and chillies arranged across a whitewashed wooden table",
    tone: "#E6EDD9",
  },
  {
    slug: "stone-ground",
    index: "02",
    title: "Stone-ground Masalas",
    shortTitle: "Stone-ground",
    tagline: "Chakki-ground low and slow",
    description:
      "Our stone chakki turns whole spices at low temperature so the oils stay in the powder, not in the air. Ground in small batches, rested overnight and packed the same week.",
    image: "/images/spice-ground.jpg",
    imageAlt:
      "Spoons of colourful stone-ground Indian spices beside coriander seeds on a dark surface",
    tone: "#F6E5C5",
  },
  {
    slug: "signature-blends",
    index: "03",
    title: "Signature Blends",
    shortTitle: "Signature blends",
    tagline: "Family recipes, balanced by hand",
    description:
      "Thirteen spices, one family ledger. From our garam masala to the shahi biryani masala we serve in the dining room, every blend is tasted and balanced batch after batch.",
    image: "/images/spice-market.jpg",
    imageAlt:
      "Bowls of colourful spices and masalas arranged at a traditional Indian spice stall",
    tone: "#F4DFC4",
  },
  {
    slug: "ready-to-cook",
    index: "04",
    title: "Ready to Cook",
    shortTitle: "Ready to cook",
    tagline: "Five-minute gravies, one-minute marinades",
    description:
      "The same gravies and marinades our chefs cook in the Rasvira kitchen, ground into honest mixes. Chop an onion, open a pack and get dinner on the table before the chai goes cold.",
    image: "/images/dish-paneer.jpg",
    imageAlt:
      "Paneer simmered in a rich golden tomato-cashew gravy with fresh coriander",
    tone: "#E9E4CF",
  },
  {
    slug: "kitchen-staples",
    index: "05",
    title: "Kitchen Staples",
    shortTitle: "Kitchen staples",
    tagline: "Honest pantry heroes for everyday meals",
    description:
      "Long-grain basmati, slow-churned ghee, plump rajma and thick poha — the quiet ingredients that make an ordinary Tuesday dinner feel generous.",
    image: "/images/catering-feast.jpg",
    imageAlt:
      "A generous Indian thali with dal, rice, roti and seasonal vegetables",
    tone: "#F2E3C8",
  },
  {
    slug: "seasonings",
    index: "06",
    title: "Seasonings",
    shortTitle: "Seasonings",
    tagline: "A final pinch that changes everything",
    description:
      "Bright, tangy, herby sprinkles for chaat, fries, grilled vegetables and everything in between. Keep one on the table and watch it disappear.",
    image: "/images/cat-street.jpg",
    imageAlt:
      "Indian street food plates with samosas, kathi rolls and chutneys",
    tone: "#F5DEC2",
  },
];

export const SHOP_ALL = {
  slug: "shop-all" as const,
  index: "00",
  title: "Shop All Spices",
  shortTitle: "Shop all",
  tagline: "The whole Rasvira spice rack in one place",
  description:
    "Whole spices, stone-ground masalas, family blends, five-minute gravies and pantry staples — everything we cook with, packed in small batches and shipped fresh from our Jaipur kitchen.",
  image: "/images/spice-market.jpg",
  imageAlt: "An abundant display of Indian spices and masalas",
  tone: "#EFE7D4",
};

export const products: Product[] = [
  /* ----------------------------- Whole spices ----------------------------- */
  {
    id: "whole-cumin",
    slug: "whole-cumin",
    name: "Whole Cumin (Jeera)",
    collection: "whole-spices",
    price: 95,
    weight: "100 g",
    meta: "Cumin seeds",
    tag: "Everyday essential",
    rating: 4.8,
    reviews: 214,
    image: "/images/spice-whole.jpg",
    imageAlt: "Whole cumin seeds scattered beside ginger and fresh spices",
    short:
      "Sun-dried Gujarat cumin with a deep, nutty warmth. Toast a spoonful in ghee and the whole kitchen knows dinner has begun.",
    description:
      "We buy whole cumin from two farming families near Unjha, sun-dry it gently and hand-sort every batch before packing. The seeds stay whole so their oils wait until the moment they meet hot ghee.",
    notes: ["Sun-dried", "Hand-sorted", "Nutty & warm"],
    heat: 1,
    usage:
      "Temper in hot ghee for dal, jeera rice and sabzi, or dry-roast and crush for raita and chaas. One teaspoon per tempering is plenty.",
    ingredients: "100% whole cumin seeds (jeera).",
    bestseller: true,
  },
  {
    id: "green-cardamom",
    slug: "green-cardamom",
    name: "Green Cardamom (Elaichi)",
    collection: "whole-spices",
    price: 249,
    mrp: 299,
    weight: "50 g",
    meta: "Whole pods",
    tag: "Idukki grown",
    rating: 4.9,
    reviews: 86,
    image: "/images/spice-whole.jpg",
    imageAlt: "Whole spices, green chillies, ginger and garlic spread across a whitewashed table",
    short:
      "Plump, bright-green pods from the Idukki hills — intensely floral, with a cool sweetness that lingers in chai, kheer and biryani.",
    description:
      "Cardamom is the first spice we taste in a good biryani and the last one we remember from a cup of chai. Ours comes from small estates in Idukki, picked at peak green and dried slowly so the pods keep their colour and perfume.",
    notes: ["Idukki hills", "Plump green pods", "Floral & sweet"],
    heat: 0,
    usage:
      "Crush a pod or two into chai, kheer, biryani and qorma. Toast lightly before grinding for desserts.",
    ingredients: "100% whole green cardamom pods (elaichi).",
    bestseller: true,
  },
  {
    id: "kashmiri-red-chilli-whole",
    slug: "kashmiri-red-chilli-whole",
    name: "Kashmiri Red Chilli (Whole)",
    collection: "whole-spices",
    price: 139,
    weight: "100 g",
    meta: "Whole dried chillies",
    tag: "Sun-dried",
    rating: 4.8,
    reviews: 124,
    image: "/images/spice-whole.jpg",
    imageAlt: "Dried Kashmiri red chillies resting on a whitewashed table",
    short:
      "Deep ruby chillies with a fruity perfume and gentle heat. They give a dish its glowing colour without setting your mouth on fire.",
    description:
      "Grown in the cooler valleys of Kashmir, these long, wrinkled chillies are sun-dried until leathery and fragrant. Their colour is natural and generous; their heat is a warm hum, not a shout.",
    notes: ["Deep ruby colour", "Gentle heat", "Fruity aroma"],
    heat: 1,
    usage:
      "Toast and grind for Kashmiri chilli powder, or simmer whole in curries, pickles and slow-braised meats for colour and fragrance.",
    ingredients: "100% whole dried Kashmiri red chillies.",
  },
  {
    id: "black-pepper",
    slug: "black-pepper",
    name: "Black Pepper (Kali Mirch)",
    collection: "whole-spices",
    price: 179,
    weight: "100 g",
    meta: "Whole peppercorns",
    tag: "Malabar coast",
    rating: 4.7,
    reviews: 67,
    image: "/images/spice-market.jpg",
    imageAlt: "Black peppercorns and whole spices in bowls at a spice market",
    short:
      "Bold Malabar peppercorns with a sharp, piney bite. Grind them at the table — the aroma is half the pleasure.",
    description:
      "Our black pepper travels up from the Malabar coast, where vines climb shade trees and the berries are picked as they turn red and dried in the sun until wrinkled and dark. Every jar is a little fiery, a little woody, entirely alive.",
    notes: ["Malabar coast", "Sharp & piney", "Whole berries"],
    heat: 2,
    usage:
      "Crack over soups, eggs, paneer and fruit, or temper in ghee with cumin. Add at the end of cooking to keep the aroma lively.",
    ingredients: "100% whole black peppercorns (kali mirch).",
  },
  {
    id: "star-anise",
    slug: "star-anise",
    name: "Star Anise (Chakra Phool)",
    collection: "whole-spices",
    price: 119,
    weight: "50 g",
    meta: "Whole pods",
    tag: "Sweet & liquorice-like",
    rating: 4.8,
    reviews: 41,
    image: "/images/spice-market.jpg",
    imageAlt: "Star-shaped star anise pods with other whole Indian spices",
    short:
      "Eight-pointed pods with a sweet liquorice warmth. One pod is enough to perfume a pot of biryani or a simmering chai.",
    description:
      "Star anise looks like a small wooden flower and tastes like a warm kitchen in winter. We source whole, unbroken pods and pack them quickly so their sweet oils stay where they belong.",
    notes: ["Whole pods", "Sweet & warming", "Biryani essential"],
    heat: 0,
    usage:
      "Drop a pod into biryani, masala chai, slow-cooked curries and broths. Break a petal into mulled drinks for a warm lift.",
    ingredients: "100% whole star anise pods.",
  },
  {
    id: "bay-leaf",
    slug: "bay-leaf",
    name: "Bay Leaf (Tej Patta)",
    collection: "whole-spices",
    price: 59,
    weight: "50 g",
    meta: "Whole dried leaves",
    tag: "Everyday tempering",
    rating: 4.6,
    reviews: 33,
    image: "/images/spice-whole.jpg",
    imageAlt: "Dried Indian bay leaves beside whole spices",
    short:
      "Fragrant Indian bay leaves with a subtle cinnamon note — the quiet backbone of a good dal tadka and every pulao.",
    description:
      "Indian tej patta is not the Mediterranean bay leaf; it is warmer, rounder and faintly sweet. Ours are whole, unbroken and dried gently to keep their essential oils.",
    notes: ["Whole leaves", "Warm & mellow", "Tempering staple"],
    heat: 0,
    usage:
      "Fry in hot ghee or oil at the start of a tadka, or tuck into rice, korma and slow-cooked curries. Remove before serving.",
    ingredients: "100% dried Indian bay leaves (tej patta).",
  },
  {
    id: "fennel-seeds",
    slug: "fennel-seeds",
    name: "Fennel Seeds (Saunf)",
    collection: "whole-spices",
    price: 69,
    weight: "100 g",
    meta: "Whole seeds",
    tag: "After-meal favourite",
    rating: 4.8,
    reviews: 74,
    image: "/images/hero-spices.jpg",
    imageAlt: "Fennel seeds, whole spices and cardamom in market bowls",
    short:
      "Sweet, plump fennel seeds with a cool anise finish. Chew a pinch after dinner or steep them in hot water for a gentle after-meal cup.",
    description:
      "From late-summer fields in Rajasthan, these fennel seeds are cleaned, hand-sorted and packed whole so their sweetness stays bright. A household staple for after-meal refreshment and Kashmiri and Bengali kitchens alike.",
    notes: ["Plump seeds", "Sweet & cooling", "After-meal classic"],
    heat: 0,
    usage:
      "Chew a pinch after meals, steep with cumin for an after-meal cup, or add to tempering for fish, aloo and chutneys.",
    ingredients: "100% whole fennel seeds (saunf).",
  },
  {
    id: "ajwain",
    slug: "ajwain",
    name: "Carom Seeds (Ajwain)",
    collection: "whole-spices",
    price: 59,
    weight: "100 g",
    meta: "Whole seeds",
    tag: "Sharply aromatic",
    rating: 4.7,
    reviews: 48,
    image: "/images/spice-market.jpg",
    imageAlt: "Bowls of ajwain and other whole Indian spices",
    short:
      "Tiny, sharp, thyme-like seeds that make parathas flaky, pakoras crisp and a after-meal water taste like home.",
    description:
      "Ajwain has a bold, almost medicinal aroma that mellows beautifully in hot ghee or dough. We source clean, well-filled seeds and sort them twice before packing.",
    notes: ["Tiny seeds", "Thyme-like bite", "Paratha essential"],
    heat: 1,
    usage:
      "Add a pinch to atta for parathas, to besan batter for pakoras, or steep in warm water with fennel after meals.",
    ingredients: "100% whole carom seeds (ajwain).",
  },
  {
    id: "kashmiri-saffron",
    slug: "kashmiri-saffron",
    name: "Kashmiri Saffron (Kesar)",
    collection: "whole-spices",
    price: 299,
    weight: "1 g",
    meta: "Grade A threads",
    tag: "Hand-picked threads",
    rating: 4.9,
    reviews: 52,
    image: "/images/hero-spices.jpg",
    imageAlt: "Saffron strands and hand-picked whole spices in market bowls",
    short:
      "Deep crimson saffron threads, hand-picked in Kashmir. A few strands turn milk, kheer and biryani a startling gold.",
    description:
      "Saffron is the world's most patient spice: crocus flowers are picked at dawn and only the red stigmas are gathered by hand. Ours comes from Pampore, near Srinagar, and is packed in a sealed jar to protect its colour and scent.",
    notes: ["Pampore, Kashmir", "Deep crimson threads", "Golden colour"],
    heat: 0,
    usage:
      "Blossom 4–6 threads in two tablespoons of warm milk for ten minutes, then stir into kheer, biryani, halwa or golden milk.",
    ingredients: "100% pure Kashmiri saffron threads (kesar).",
  },
  {
    id: "white-sesame",
    slug: "white-sesame",
    name: "White Sesame (Safed Til)",
    collection: "whole-spices",
    price: 79,
    weight: "100 g",
    meta: "Whole seeds",
    tag: "Nutty & toasted",
    rating: 4.6,
    reviews: 26,
    image: "/images/spice-whole.jpg",
    imageAlt: "White sesame seeds among whole Indian spices",
    short:
      "Creamy, nutty white sesame seeds that toast to a golden crackle — for chikki, chutney, til laddoo and everyday sprinkles.",
    description:
      "Plump white sesame seeds, cleaned and packed fresh. Toast them gently in a dry pan, grind coarse and you have the base of a finishing sprinkle that upgrades any bowl.",
    notes: ["Whole seeds", "Nutty flavour", "Calcium-rich"],
    heat: 0,
    usage:
      "Toast in a dry pan for chikki, laddoo and chutneys, or grind with roasted cumin for a sesame finishing sprinkle over dal and bowls.",
    ingredients: "100% whole white sesame seeds (safed til).",
  },
  {
    id: "black-sesame",
    slug: "black-sesame",
    name: "Black Sesame (Kala Til)",
    collection: "whole-spices",
    price: 89,
    weight: "100 g",
    meta: "Whole seeds",
    tag: "Earthy & rich",
    rating: 4.7,
    reviews: 22,
    image: "/images/spice-whole.jpg",
    imageAlt: "Black sesame seeds and whole spices on a whitewashed table",
    short:
      "Glossy black sesame with a deeper, earthier toast than white til. Toast both together for a finishing sprinkle that tastes like winter.",
    description:
      "Black sesame seeds bring colour and a darker, roasted depth to everything they touch. We source small lots, clean them gently and pack them whole so they arrive ready to toast.",
    notes: ["Whole seeds", "Earthy & deep", "Rich in iron"],
    heat: 0,
    usage:
      "Toast lightly and sprinkle over salads, dal, stir-fries and grain bowls, or grind into chikki and laddoo.",
    ingredients: "100% whole black sesame seeds (kala til).",
  },

  /* ----------------------------- Stone-ground ----------------------------- */
  {
    id: "turmeric-powder",
    slug: "turmeric-powder",
    name: "Turmeric Powder (Haldi)",
    collection: "stone-ground",
    price: 79,
    weight: "100 g",
    meta: "Stone-ground",
    tag: "High curcumin",
    rating: 4.8,
    reviews: 301,
    image: "/images/spice-ground.jpg",
    imageAlt: "Vibrant yellow haldi powder in a spoon beside whole spices",
    short:
      "Earthy, golden turmeric ground from whole Salem fingers at low temperature. Bright colour, clean warmth, no chalky fillers.",
    description:
      "Good haldi should smell earthy and a little peppery, not dusty. We grind whole turmeric fingers on a slow stone chakki, keeping the temperature low so the curcumin that gives turmeric its gold stays intact.",
    notes: ["Stone-ground", "Salem turmeric", "Earthy & bright"],
    heat: 1,
    usage:
      "Add a quarter teaspoon to dals, sabzi and curries early in cooking, or whisk into warm milk with a grind of pepper for golden milk.",
    ingredients: "100% turmeric powder (haldi).",
    bestseller: true,
  },
  {
    id: "coriander-powder",
    slug: "coriander-powder",
    name: "Coriander Powder (Dhania)",
    collection: "stone-ground",
    price: 69,
    weight: "100 g",
    meta: "Stone-ground",
    tag: "Body & sweetness",
    rating: 4.7,
    reviews: 188,
    image: "/images/spice-ground.jpg",
    imageAlt: "Coriander powder in a spoon beside coriander seeds",
    short:
      "Fragrant, warm coriander powder that gives curries their body and gentle sweetness. Ground slow from plump Rajasthani seeds.",
    description:
      "Coriander is the quiet builder of Indian gravies: it thickens, sweetens and rounds off the heat of chilli. We roast the seeds lightly before stone-grinding so the powder smells nutty and fresh, never raw.",
    notes: ["Lightly roasted", "Stone-ground", "Warm & citrusy"],
    heat: 0,
    usage:
      "Use one to two teaspoons per two servings of curry or dal, added to the masala base with a splash of water so it blooms without burning.",
    ingredients: "100% coriander seed powder (dhania), lightly roasted.",
    bestseller: true,
  },
  {
    id: "roasted-cumin-powder",
    slug: "roasted-cumin-powder",
    name: "Roasted Cumin Powder (Bhuna Jeera)",
    collection: "stone-ground",
    price: 109,
    weight: "100 g",
    meta: "Stone-ground",
    tag: "Slow-roasted",
    rating: 4.9,
    reviews: 143,
    image: "/images/spice-ground.jpg",
    imageAlt: "Roasted cumin powder beside cumin seeds and ground spices",
    short:
      "Cumin seeds roasted slowly until mahogany-brown and nutty, then stone-ground. The finishing dust for raita, chaat and chaas.",
    description:
      "Roasting is an act of patience: a few seconds too long and cumin turns bitter. We roast small batches in an iron kadhai until the aroma fills the room, then cool and stone-grind them.",
    notes: ["Slow-roasted", "Deeply nutty", "Finishing spice"],
    heat: 1,
    usage:
      "Dust over raita, chaat, chaas, fruit or grilled corn. Stir into warm ghee and spoon over dal for an instant bhuna jeera tadka.",
    ingredients: "100% roasted cumin seed powder (bhuna jeera).",
    bestseller: true,
  },
  {
    id: "kashmiri-chilli-powder",
    slug: "kashmiri-chilli-powder",
    name: "Kashmiri Chilli Powder",
    collection: "stone-ground",
    price: 139,
    weight: "100 g",
    meta: "Stone-ground",
    tag: "Deep ruby colour",
    rating: 4.8,
    reviews: 221,
    image: "/images/spice-market.jpg",
    imageAlt: "A mound of deep red Kashmiri chilli powder among whole spices",
    short:
      "A vivid, ruby-red chilli powder with gentle heat and a fruity finish. Colour first, warmth second — the tandoor cook's secret.",
    description:
      "We stone-grind whole sun-dried Kashmiri chillies without adding colour or starch. The result is a powder that turns pale gravies a rich red and tastes sweetly smoky rather than fiery.",
    notes: ["Natural ruby colour", "Gentle heat", "Fruit-forward"],
    heat: 1,
    usage:
      "Use two teaspoons in tandoori marinades, butter chicken, rogan josh and aloo gobhi for colour; add with a splash of water so it never scorches.",
    ingredients: "100% Kashmiri red chilli powder.",
    bestseller: true,
  },
  {
    id: "black-pepper-powder",
    slug: "black-pepper-powder",
    name: "Black Pepper Powder",
    collection: "stone-ground",
    price: 149,
    weight: "50 g",
    meta: "Stone-ground",
    tag: "Freshly crushed",
    rating: 4.7,
    reviews: 52,
    image: "/images/spice-ground.jpg",
    imageAlt: "Stone-ground black pepper beside peppercorns and other spices",
    short:
      "Crushed from whole Malabar peppercorns in small lots — hot, woody and pungent, with none of the dustiness of old pepper.",
    description:
      "Pepper loses its magic the longer it sits ground. We grind small batches of Malabar peppercorns coarse-medium so each pinch still carries real heat and pine-like aroma.",
    notes: ["Coarse-ground", "Malabar peppercorn", "Sharp & warming"],
    heat: 2,
    usage:
      "Finish soups, eggs, paneer bhurji and fruit with a pinch, or add to marinades and pepper rasam at the end of cooking.",
    ingredients: "100% black pepper powder (kali mirch).",
  },
  {
    id: "dry-ginger-powder",
    slug: "dry-ginger-powder",
    name: "Dry Ginger Powder (Saunth)",
    collection: "stone-ground",
    price: 99,
    weight: "100 g",
    meta: "Stone-ground",
    tag: "Warming & zesty",
    rating: 4.6,
    reviews: 38,
    image: "/images/spice-ground.jpg",
    imageAlt: "Dry ginger powder in a spoon beside whole dried ginger",
    short:
      "Sun-dried ginger ground to a warm, zesty powder. A pinch wakes up chai, kadha and a winter comfort cup.",
    description:
      "Dry ginger is warmer and more concentrated than fresh. We dry whole ginger rhizomes and stone-grind them into a fine, fragrant powder that keeps well in the pantry.",
    notes: ["Sun-dried ginger", "Zesty & warming", "Small-batch"],
    heat: 1,
    usage:
      "Add a small pinch to chai, kadha or a warm fennel-ginger cup, or use in gingerbread, chutney and marinades.",
    ingredients: "100% dry ginger powder (saunth).",
  },

  /* ---------------------------- Signature blends --------------------------- */
  {
    id: "garam-masala",
    slug: "garam-masala",
    name: "Rasvira Garam Masala",
    collection: "signature-blends",
    price: 149,
    weight: "100 g",
    meta: "13-spice blend",
    tag: "Family recipe",
    rating: 4.9,
    reviews: 412,
    image: "/images/spice-market.jpg",
    imageAlt: "Bowls of whole spices and masalas at a traditional Indian spice stall",
    short:
      "Our thirteen-spice family ledger blend — roasted, stone-ground and rested overnight. Deep, smoky-sweet and never bitter.",
    description:
      "Nani Rasvira wrote her garam masala in the margins of an old ledger: thirteen spices, each roasted separately because no two like the same heat. We still follow her method, grinding small batches and resting the blend overnight so the flavours settle.",
    notes: ["13 whole spices", "Small-batch roasted", "Sweet, smoky warmth"],
    heat: 2,
    usage:
      "Sprinkle half a teaspoon at the end of curries, dal, sabzi and paneer dishes, or whisk into yoghurt for a quick marinade. Add late so its perfume stays.",
    ingredients:
      "Coriander, cumin, black cardamom, green cardamom, cinnamon, clove, black pepper, bay leaf, nutmeg, mace, star anise, fennel and dry ginger.",
    bestseller: true,
  },
  {
    id: "shahi-biryani-masala",
    slug: "shahi-biryani-masala",
    name: "Shahi Biryani Masala",
    collection: "signature-blends",
    price: 169,
    mrp: 225,
    weight: "100 g",
    meta: "Royal dum blend",
    tag: "Deal of the day",
    rating: 4.9,
    reviews: 176,
    image: "/images/dish-biryani.jpg",
    imageAlt: "A steaming bowl of dum biryani with saffron rice and spices",
    short:
      "The biryani blend from our dining room, now in your kitchen. Saffron, rose, fried onion and whole spices in perfect balance.",
    description:
      "Every Sunday in our Jaipur kitchen, we layer long-grain rice with this masala, saffron milk and slow-cooked filling, then seal the handi on dum. This is that blend — minus the guesswork.",
    notes: ["Saffron & rose notes", "Whole-spice base", "Restaurant-style dum"],
    heat: 2,
    usage:
      "Use two tablespoons for every 500 g of rice and 400 g of vegetables or meat. Layer with saffron milk and fried onions, then cook on dum for 20 minutes.",
    ingredients:
      "Coriander, cumin, red chilli, turmeric, black pepper, cardamom, cinnamon, clove, bay leaf, mace, nutmeg, dried rose petals and saffron.",
    bestseller: true,
    deal: true,
  },
  {
    id: "chaat-masala",
    slug: "chaat-masala",
    name: "Amritsari Chaat Masala",
    collection: "signature-blends",
    price: 89,
    weight: "100 g",
    meta: "Tangy sprinkle",
    tag: "Street-style tang",
    rating: 4.8,
    reviews: 204,
    image: "/images/dish-samosa.jpg",
    imageAlt: "Crisp samosa chaat topped with yoghurt, sev and pomegranate",
    short:
      "Sharp black salt, tart amchur and roasted cumin — the exact tangy dust that makes a paper plate of chaat sing.",
    description:
      "A good chaat masala wakes up your tongue: salty, sour, a little funky from black salt, finished with roasted cumin and mint. We balance ours in small batches so every sprinkle tastes bright.",
    notes: ["Black salt & amchur", "Roasted cumin", "Bright & tangy"],
    heat: 1,
    usage:
      "Dust over fruit, cucumber sticks, boiled eggs, chaat, fries and buttermilk. A pinch in a glass of nimbu pani works wonders.",
    ingredients:
      "Black salt, rock salt, amchur (dry mango powder), roasted cumin, coriander, black pepper, dry mint, ajwain and chilli.",
    bestseller: true,
  },
  {
    id: "sambar-masala",
    slug: "sambar-masala",
    name: "Sambar Masala",
    collection: "signature-blends",
    price: 119,
    weight: "100 g",
    meta: "South Indian blend",
    tag: "Slow-roasted",
    rating: 4.7,
    reviews: 98,
    image: "/images/spice-market.jpg",
    imageAlt: "Sambar masala and roasted whole spices arranged in small bowls",
    short:
      "Toasted dal, fenugreek, curry leaf and red chilli — a robust, aromatic sambar blend that smells like a Sunday breakfast.",
    description:
      "We roast each ingredient separately — chana dal for body, fenugreek for a gentle bitter note, coriander and dried chilli for warmth — then grind them together with asafoetida and curry leaves.",
    notes: ["Roasted dal & fenugreek", "Curry leaf aroma", "Robust & savoury"],
    heat: 2,
    usage:
      "Two teaspoons per pot of sambar, added with tamarind water and simmered for ten minutes. Also lovely in vegetable kootu and rasam.",
    ingredients:
      "Coriander, chana dal, toor dal, red chilli, fenugreek, black pepper, cumin, dried curry leaf, asafoetida and turmeric.",
  },
  {
    id: "kitchen-king-masala",
    slug: "kitchen-king-masala",
    name: "Kitchen King Masala",
    collection: "signature-blends",
    price: 129,
    weight: "100 g",
    meta: "All-rounder blend",
    tag: "One spoon, any sabzi",
    rating: 4.8,
    reviews: 117,
    image: "/images/cat-curries.jpg",
    imageAlt: "A richly spiced Indian curry served with fresh naan",
    short:
      "A mellow, all-rounder blend for the days you want one spoon to do the work — sabzi, paneer, pulao or a quick gravy.",
    description:
      "Kitchen King is the friendly cousin of garam masala: softer, sweeter and generous with coriander, fennel and dried fenugreek. It turns a handful of vegetables into something that tastes slow-cooked.",
    notes: ["Mellow & aromatic", "Kasuri methi finish", "Weeknight hero"],
    heat: 1,
    usage:
      "Use one to two teaspoons per sabzi, paneer dish or pulao. Bloom in ghee with chopped tomatoes for a quick gravy base.",
    ingredients:
      "Coriander, cumin, red chilli, turmeric, fennel, dry fenugreek leaf, black pepper, cinnamon, cardamom and clove.",
  },
  {
    id: "chai-masala",
    slug: "chai-masala",
    name: "Cutting Chai Masala",
    collection: "signature-blends",
    price: 139,
    weight: "100 g",
    meta: "Chai blend",
    tag: "Morning ritual",
    rating: 4.9,
    reviews: 154,
    image: "/images/hero-spices.jpg",
    imageAlt: "Bowls of whole chai spices — cardamom, cinnamon and cloves — at a market stall",
    short:
      "Green cardamom, ginger, clove and a whisper of black pepper — a warm, rounded chai masala for strong tea and hot milk.",
    description:
      "The chai at our kitchen counter is a small ceremony: ginger bruised in a mortar, cardamom crushed just before it hits the pan, tea boiled twice. This blend bottles that ritual for your own stove.",
    notes: ["Cardamom-forward", "Ginger warmth", "Just sweet enough"],
    heat: 1,
    usage:
      "Use a quarter teaspoon per two cups of chai. Simmer with water, tea leaves and ginger for two minutes before adding milk.",
    ingredients:
      "Green cardamom, dry ginger, cinnamon, clove, black pepper, fennel and star anise.",
  },
  {
    id: "golden-haldi-blend",
    slug: "golden-haldi-blend",
    name: "Golden Haldi Blend",
    collection: "signature-blends",
    price: 199,
    weight: "120 g",
    meta: "Six-spice ritual blend",
    tag: "Golden milk essential",
    rating: 4.8,
    reviews: 63,
    image: "/images/spice-ground.jpg",
    imageAlt: "Golden turmeric and warming ground spices in spoons beside whole coriander",
    short:
      "Six familiar spices — turmeric, ginger, cinnamon, cardamom, black pepper and a hint of nutmeg — ready to stir into warm milk.",
    description:
      "Our take on the golden cup: stone-ground Salem turmeric leads, ginger and cinnamon bring warmth, green cardamom softens the edges and a pinch of black pepper helps your body make the most of the turmeric.",
    notes: ["Six-spice blend", "Turmeric-led", "Warm & creamy"],
    heat: 1,
    usage:
      "Whisk half a teaspoon into 200 ml hot milk with a little honey or jaggery. Simmer for two minutes, strain and sip.",
    ingredients:
      "Turmeric, dry ginger, cinnamon, green cardamom, black pepper and nutmeg.",
  },

  /* ----------------------------- Ready to cook ---------------------------- */
  {
    id: "paneer-shahi-korma-mix",
    slug: "paneer-shahi-korma-mix",
    name: "5-Minute Paneer Shahi Korma Mix",
    collection: "ready-to-cook",
    price: 175,
    weight: "80 g",
    meta: "5-minute gravy mix",
    tag: "Weeknight hero",
    rating: 4.7,
    reviews: 64,
    image: "/images/dish-paneer.jpg",
    imageAlt: "Paneer shahi korma with a golden cashew gravy and fresh coriander",
    short:
      "A golden cashew-khoya korma gravy the way our kitchen makes it, ready in five minutes. Just add paneer and a splash of milk.",
    description:
      "Our chefs slow-roast onion, cashew and a dozen spices for the dining room's shahi korma. For your kitchen, we've cooked that base down into a mix — you add fresh paneer and finish with cream.",
    notes: ["Real cashew base", "No artificial colour", "Serves 2"],
    heat: 1,
    usage:
      "Whisk the pack with 200 ml water and 50 ml milk. Simmer for five minutes, add 250 g paneer cubes and a knob of butter, and finish with kasuri methi.",
    ingredients:
      "Cashew, onion, milk solids, coriander, cumin, green cardamom, cinnamon, bay leaf, turmeric, red chilli, ginger, garlic and salt.",
  },
  {
    id: "royal-butter-chicken-mix",
    slug: "royal-butter-chicken-mix",
    name: "5-Minute Royal Butter Chicken Mix",
    collection: "ready-to-cook",
    price: 175,
    weight: "80 g",
    meta: "5-minute gravy mix",
    tag: "From our dining room",
    rating: 4.8,
    reviews: 91,
    image: "/images/dish-butter-chicken.jpg",
    imageAlt: "Creamy butter chicken in a tomato-cashew gravy with white butter",
    short:
      "Velvety tomato-cashew gravy with kasuri methi and white butter — the Rasvira dining room favourite, ready in five minutes.",
    description:
      "The butter chicken you love from our table starts with a slow-cooked tomato base, whole spices and a generous finish of white butter. We've captured all of it in a pack so you only need to add chicken or paneer.",
    notes: ["Tomato-cashew base", "Kasuri methi finish", "Serves 2"],
    heat: 2,
    usage:
      "Stir the mix into 250 ml warm water and 100 ml milk. Simmer for five minutes, add 300 g grilled chicken or paneer, and finish with butter and kasuri methi.",
    ingredients:
      "Tomato, cashew, butter, milk solids, kasuri methi, coriander, Kashmiri chilli, garam masala, ginger, garlic, sugar and salt.",
  },
  {
    id: "dal-makhani-mix",
    slug: "dal-makhani-mix",
    name: "5-Minute Dal Makhani Mix",
    collection: "ready-to-cook",
    price: 155,
    weight: "80 g",
    meta: "5-minute dal mix",
    tag: "Slow-cooked flavour",
    rating: 4.7,
    reviews: 58,
    image: "/images/cat-curries.jpg",
    imageAlt: "Creamy dal makhani served in a copper bowl with naan",
    short:
      "Buttery black urad, smoky slow-cooked flavour and gentle spice — for when you want dal makhani on a Tuesday, not a Sunday.",
    description:
      "Real dal makhani takes eight hours on low flame. Our mix uses slow-roasted black urad flour and a smoked butter base to get you ninety percent of the way in five minutes — add cooked dal and simmer.",
    notes: ["Black urad base", "Buttery & smoky", "Serves 2"],
    heat: 1,
    usage:
      "Whisk into 200 ml water and 100 ml milk, simmer five minutes, then stir in one cup of cooked black urad or kidney beans and finish with butter.",
    ingredients:
      "Black urad flour, butter, tomato, onion, cream, ginger, garlic, cumin, garam masala, red chilli and salt.",
  },
  {
    id: "tandoori-marinade-mix",
    slug: "tandoori-marinade-mix",
    name: "1-Minute Tandoori Marinade Mix",
    collection: "ready-to-cook",
    price: 95,
    weight: "60 g",
    meta: "1-minute marinade",
    tag: "Coat. Grill. Tandoori.",
    rating: 4.8,
    reviews: 88,
    image: "/images/cat-tandoor.jpg",
    imageAlt: "Sizzling paneer tikka with charred peppers and onions on a cast iron plate",
    short:
      "Yoghurt, Kashmiri chilli and smoky spices in one pack. Coat paneer, chicken or cauliflower and grill in an hour.",
    description:
      "The tandoori marinade from our kitchen: hung curd powder, Kashmiri chilli, ajwain, garam masala and a hit of mustard oil. Mix with thick yoghurt and let the grill do the rest.",
    notes: ["Smoky & tangy", "Works with paneer or chicken", "Makes 300 g"],
    heat: 2,
    usage:
      "Mix the pack with 150 g thick yoghurt. Coat 300 g paneer, chicken or cauliflower and rest for at least an hour. Grill or air-fry until charred.",
    ingredients:
      "Yoghurt solids, Kashmiri chilli, coriander, cumin, ajwain, garam masala, dry fenugreek, mustard, turmeric and salt.",
  },
  {
    id: "malai-tikka-marinade-mix",
    slug: "malai-tikka-marinade-mix",
    name: "1-Minute Malai Tikka Marinade Mix",
    collection: "ready-to-cook",
    price: 95,
    weight: "60 g",
    meta: "1-minute marinade",
    tag: "Creamy & mild",
    rating: 4.7,
    reviews: 46,
    image: "/images/cat-tandoor.jpg",
    imageAlt: "Creamy malai tikka skewers with peppers and onions",
    short:
      "A mild, creamy malai marinade with cheese, cashew and green cardamom. The crowd-pleaser that disappears first.",
    description:
      "Mild enough for the spice-shy and rich enough for everyone else. Mix with cream or curd, coat paneer or chicken and grill until the edges soften and char.",
    notes: ["Creamy & gentle", "Cardamom & cheese", "Makes 300 g"],
    heat: 0,
    usage:
      "Whisk the pack with 100 g thick yoghurt and 50 g cream. Coat 300 g paneer or chicken and rest for an hour. Grill or air-fry until golden.",
    ingredients:
      "Cheese powder, cashew, milk solids, green cardamom, white pepper, ginger, garlic, coriander and salt.",
  },

  /* ---------------------------- Kitchen staples --------------------------- */
  {
    id: "aged-basmati-rice",
    slug: "aged-basmati-rice",
    name: "Aged Basmati Rice",
    collection: "kitchen-staples",
    price: 189,
    weight: "1 kg",
    meta: "Two-year aged",
    tag: "Long-grain",
    rating: 4.8,
    reviews: 132,
    image: "/images/dish-biryani.jpg",
    imageAlt: "Fluffy long-grain basmati rice layered in a dum biryani",
    short:
      "Two-year aged Pusa basmati with long, slender grains that cook up separate, fragrant and feather-light.",
    description:
      "Aged basmati absorbs less water and cooks into longer, separate grains — the reason a good biryani looks like a good biryani. Ours is matured for two years in Haryana before packing.",
    notes: ["Two-year aged", "Extra-long grain", "Never sticky"],
    heat: 0,
    usage:
      "Rinse gently, soak for 20 minutes and use 1 cup rice to 1.5 cups water for absorption, or boil and drain for biryani.",
    ingredients: "100% aged Pusa basmati rice.",
  },
  {
    id: "poha",
    slug: "poha",
    name: "Thick Poha (Flattened Rice)",
    collection: "kitchen-staples",
    price: 65,
    weight: "500 g",
    meta: "Thick flakes",
    tag: "Breakfast staple",
    rating: 4.6,
    reviews: 47,
    image: "/images/cat-street.jpg",
    imageAlt: "Indian breakfast plates with poha, sev and chutney",
    short:
      "Thick, sturdy flattened rice that holds its shape when tossed with turmeric, peanuts and curry leaves.",
    description:
      "Thin poha turns to mush; our thick poha stays fluffy and separate, soaking up the tadka without losing its bite. A dependable base for kanda poha, chivda and ukadiche modak.",
    notes: ["Thick flakes", "Holds shape", "Quick breakfast"],
    heat: 0,
    usage:
      "Rinse in a colander under cold water for 30 seconds until soft, then toss with a turmeric-peanut tadka and finish with lemon and sev.",
    ingredients: "100% parboiled rice (flattened).",
  },
  {
    id: "rajma",
    slug: "rajma",
    name: "Jammu Rajma (Kidney Beans)",
    collection: "kitchen-staples",
    price: 129,
    weight: "500 g",
    meta: "Whole beans",
    tag: "Creamy & plump",
    rating: 4.7,
    reviews: 39,
    image: "/images/cat-curries.jpg",
    imageAlt: "A bowl of rajma curry served with steamed rice",
    short:
      "Plump, creamy Jammu rajma that cooks down to a rich gravy without turning mushy. Sunday lunch in a bowl.",
    description:
      "Jammu rajma is prized for kidney beans that stay whole while turning buttery inside. Soak overnight, pressure-cook with onion-tomato masala and finish with a knob of butter.",
    notes: ["Plump & creamy", "Holds shape", "Protein-rich"],
    heat: 0,
    usage:
      "Soak 1 cup overnight, pressure-cook with 3 cups water until soft, then simmer into rajma masala with ginger, tomato and Rasvira garam masala.",
    ingredients: "100% whole kidney beans (rajma).",
  },
  {
    id: "sabudana",
    slug: "sabudana",
    name: "Sabudana (Sago Pearls)",
    collection: "kitchen-staples",
    price: 89,
    weight: "500 g",
    meta: "Nylon pearls",
    tag: "Vrat favourite",
    rating: 4.6,
    reviews: 31,
    image: "/images/catering-feast.jpg",
    imageAlt: "A festive Indian thali with sabudana khichdi and accompaniments",
    short:
      "Clean, bright nylon sabudana pearls that soften evenly and turn beautifully chewy in khichdi, vada and kheer.",
    description:
      "Our sabudana is the nylon variety — brighter, cleaner and less starchy than the rest. Rinse, soak for two hours and they are ready for a comforting bowl of upvas khichdi.",
    notes: ["Nylon pearls", "Clean & bright", "No stickiness"],
    heat: 0,
    usage:
      "Rinse and soak in just enough water for 2 hours. Toss with roasted peanuts, cumin, green chilli and lemon for khichdi, or simmer in milk for kheer.",
    ingredients: "100% tapioca sago pearls (sabudana).",
  },
  {
    id: "desi-ghee",
    slug: "desi-ghee",
    name: "Slow-Churned Desi Ghee",
    collection: "kitchen-staples",
    price: 549,
    weight: "500 ml",
    meta: "A2 cow milk",
    tag: "Nutty & golden",
    rating: 4.9,
    reviews: 73,
    image: "/images/catering-feast.jpg",
    imageAlt: "A bowl of golden desi ghee beside an Indian feast",
    short:
      "Golden, grainy ghee made from slow-churned A2 cow milk. The aroma that makes dal, roti and halwa taste like home.",
    description:
      "We culture cream, churn it into butter and simmer it slowly until the milk solids turn nutty and golden. No shortcuts, no essence — just a jar of ghee with a deep roasted aroma.",
    notes: ["A2 cow milk", "Slow-simmered", "Golden & grainy"],
    heat: 0,
    usage:
      "Use for tadka, parathas, halwa and sautéing. Stir a spoon into hot dal, khichdi or sabzi just before serving.",
    ingredients: "100% clarified butter (ghee) from A2 cow milk.",
  },

  /* ------------------------------ Seasonings ------------------------------ */
  {
    id: "seasoning-trio",
    slug: "seasoning-trio",
    name: "Seasoning Trio",
    collection: "seasonings",
    price: 249,
    mrp: 297,
    weight: "Pack of 3",
    meta: "Pack of 3 · 100 g each",
    tag: "Save ₹48",
    rating: 4.8,
    reviews: 74,
    image: "/images/cat-street.jpg",
    imageAlt: "A trio of sprinklers beside crispy chaat and fries",
    short:
      "Peri Peri, Lemon Chilli and Garden Herb — three table sprinklers for fries, eggs, popcorn and everything in between.",
    description:
      "Our three favourite sprinkles in one box. Keep one on the dining table, one by the air fryer and one in your work bag — you will use them more than you think.",
    notes: ["Three full packs", "No MSG", "Gift-ready box"],
    heat: 2,
    usage:
      "Sprinkle over fries, eggs, popcorn, grilled vegetables and grilled paneer. Use about a quarter teaspoon per serving.",
    ingredients:
      "Peri Peri: chilli, garlic, onion, oregano, paprika, salt. Lemon Chilli: lime powder, chilli, black pepper, salt. Garden Herb: basil, oregano, thyme, parsley, garlic, salt.",
  },
  {
    id: "peri-peri-seasoning",
    slug: "peri-peri-seasoning",
    name: "Peri Peri Seasoning",
    collection: "seasonings",
    price: 99,
    weight: "100 g",
    meta: "Table sprinkle",
    tag: "Bold & smoky",
    rating: 4.7,
    reviews: 61,
    image: "/images/cat-street.jpg",
    imageAlt: "Red peri peri seasoning sprinkled over crispy fries",
    short:
      "Smoky, garlicky, warmly spicy — the red-orange dust that turns plain fries into the first thing to disappear.",
    description:
      "Inspired by the roadside fries our chefs make after service, this blend balances bird's-eye chilli with garlic, paprika and a hit of dried oregano.",
    notes: ["Smoky chilli", "Garlicky", "No added colour"],
    heat: 2,
    usage:
      "Dust over hot fries, potato wedges, popcorn, grilled corn and paneer, or stir into mayonnaise for an instant dip.",
    ingredients:
      "Red chilli, paprika, garlic, onion, oregano, black pepper, sugar and salt.",
  },
  {
    id: "lemon-chilli-sprinkle",
    slug: "lemon-chilli-sprinkle",
    name: "Lemon Chilli Sprinkle",
    collection: "seasonings",
    price: 99,
    weight: "100 g",
    meta: "Table sprinkle",
    tag: "Bright & zesty",
    rating: 4.6,
    reviews: 29,
    image: "/images/cat-street.jpg",
    imageAlt: "Lemon chilli sprinkle over fresh chaat and snacks",
    short:
      "Sun-dried lime, green chilli and a little black salt — a bright, zingy sprinkle for chaat, fruit and cold drinks.",
    description:
      "When a dish needs a squeeze of lime but you want more depth, this is the pinch to reach for. Real dried lime gives it a fresh, sharp perfume, with green chilli for gentle heat.",
    notes: ["Real lime powder", "Green chilli kick", "Great on fruit"],
    heat: 1,
    usage:
      "Sprinkle over cut fruit, cucumber, chaat, roasted corn, popcorn and fries, or rim a glass for nimbu pani.",
    ingredients:
      "Dried lime powder, green chilli, black salt, black pepper, cumin and salt.",
  },
  {
    id: "garden-herb-seasoning",
    slug: "garden-herb-seasoning",
    name: "Garden Herb Seasoning",
    collection: "seasonings",
    price: 119,
    weight: "50 g",
    meta: "Table sprinkle",
    tag: "Fresh & herby",
    rating: 4.6,
    reviews: 24,
    image: "/images/cat-tandoor.jpg",
    imageAlt: "Herb seasoning scattered over grilled vegetables and paneer",
    short:
      "Basil, oregano, thyme and parsley with toasted garlic — a quiet, fragrant sprinkle for grilled vegetables and garlic bread.",
    description:
      "Not everyone wants heat. This mellow blend of four herbs, garlic and a little sea salt is here for roasted vegetables, pastas, garlic bread and morning eggs.",
    notes: ["Four herbs", "Toasted garlic", "No heat"],
    heat: 0,
    usage:
      "Sprinkle over fries, garlic bread, roasted vegetables, pasta and eggs, or mix into olive oil for a quick bread dip.",
    ingredients:
      "Basil, oregano, thyme, parsley, garlic, onion, black pepper and sea salt.",
  },
];

export function getCollection(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function getCollectionPage(slug: string): Collection | typeof SHOP_ALL | undefined {
  if (slug === "shop-all") return SHOP_ALL;
  return getCollection(slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByCollection(collection: CollectionSlug): Product[] {
  return products.filter((product) => product.collection === collection);
}

export function getBestsellers(limit = 8): Product[] {
  return products.filter((product) => product.bestseller).slice(0, limit);
}

export function getDealProduct(): Product {
  return products.find((product) => product.deal) ?? products[0];
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCollection = products.filter(
    (item) => item.collection === product.collection && item.id !== product.id,
  );
  const rest = products.filter(
    (item) => item.collection !== product.collection && item.id !== product.id,
  );
  return [...sameCollection, ...rest].slice(0, limit);
}

export function collectionSlugLabel(slug: CollectionSlug): string {
  return getCollection(slug)?.title ?? "Rasvira";
}
