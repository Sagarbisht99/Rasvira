export type ArticleCategory =
  | "Know your spice"
  | "Heat guide"
  | "Masala 101"
  | "Kitchen basics"
  | "From our kitchen"
  | "Spice guides"
  | "Rituals";

export type ArticleSection = {
  heading?: string;
  paragraphs: string[];
  list?: string[];
  tip?: string;
};

export type ArticleRecipe = {
  title: string;
  meta: string;
  ingredients: string[];
  steps: string[];
  note?: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  lesson?: string;
  date: string;
  dateLabel: string;
  readTime: number;
  image: string;
  imageAlt: string;
  tags: string[];
  sections: ArticleSection[];
  recipe?: ArticleRecipe;
  relatedProducts: string[];
};

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  "Know your spice",
  "Spice guides",
  "Masala 101",
  "Kitchen basics",
  "Heat guide",
  "From our kitchen",
  "Rituals",
];

export const articles: Article[] = [
  {
    slug: "turmeric-powder-guide",
    title: "Turmeric powder: what makes a good haldi, and how to use it",
    excerpt:
      "Colour is the least interesting thing about turmeric. Here is how to spot a fresh, stone-ground haldi and coax out its warm, peppery depth.",
    category: "Know your spice",
    lesson: "Lesson 01",
    date: "2026-12-07",
    dateLabel: "7 Dec 2026",
    readTime: 4,
    image: "/images/spice-ground.jpg",
    imageAlt:
      "Golden turmeric powder in a spoon beside whole spices and coriander seeds",
    tags: ["turmeric", "haldi", "spices 101"],
    sections: [
      {
        heading: "What good haldi smells like",
        paragraphs: [
          "Hold a spoon of turmeric close to your nose. Fresh, well-ground haldi smells earthy and faintly peppery, with a citrus edge that tickles the back of your throat. If it smells like nothing, or like old cupboard dust, the oils have already gone.",
          "Colour tells you half the story. A deep, slightly uneven gold usually means whole turmeric fingers were ground slowly. Neon yellow is often a sign of polishing or added colour — something we refuse to do in our kitchen.",
        ],
      },
      {
        heading: "Why slow grinding matters",
        paragraphs: [
          "Turmeric is a rhizome, not a seed, and its colour and aroma live in delicate oils. Fast industrial mills generate heat, and heat burns those oils away. Our stone chakki turns the dried fingers at low temperature, so the powder keeps its natural warmth and stays golden in a hot pan.",
          "We grind in small batches because turmeric is at its best in the first few weeks after grinding. A 100 g pack that finishes within a month will always beat a kilo that sits in the cupboard until Diwali.",
        ],
      },
      {
        heading: "How to cook with it",
        paragraphs: [
          "Turmeric needs a little fat and gentle heat to bloom. Add a quarter teaspoon to hot ghee or oil before the onions go in, or stir it into a dal with a spoon of ghee just before the lid goes on.",
          "For golden milk, whisk it into warm milk with a crack of black pepper and a little jaggery. The pepper is not decoration — it helps your body absorb curcumin, the compound that gives turmeric its reputation.",
        ],
        tip: "A pinch of turmeric in a pot of rice turns the grains pale gold and adds a gentle earthiness that pairs beautifully with rajma or chole.",
      },
    ],
    relatedProducts: ["turmeric-powder", "garam-masala", "golden-haldi-blend"],
  },
  {
    slug: "kashmiri-chilli-powder-guide",
    title: "Kashmiri chilli powder: colour first, gentle heat second",
    excerpt:
      "The secret behind a glowing rogan josh, a ruby butter chicken and a tandoori plate that looks as good as it tastes.",
    category: "Heat guide",
    lesson: "Lesson 02",
    date: "2026-12-03",
    dateLabel: "3 Dec 2026",
    readTime: 3,
    image: "/images/spice-market.jpg",
    imageAlt:
      "Bowls of red chilli powder and whole spices at an Indian spice stall",
    tags: ["kashmiri chilli", "heat", "colour"],
    sections: [
      {
        heading: "What makes Kashmiri chilli different",
        paragraphs: [
          "Most chilli powders are built for heat. Kashmiri chilli is built for colour. The long, wrinkled pods are grown in cooler valleys, sun-dried slowly and ground into a powder that stains gravies a deep, glowing red while barely raising the temperature on your tongue.",
          "That is why our chefs reach for it in dishes that need to look celebratory without becoming a test of endurance: butter chicken, tandoori marinades, rogan josh, dum aloo and even a simple jeera aloo.",
        ],
      },
      {
        heading: "How to read the heat",
        paragraphs: [
          "On our heat scale, Kashmiri chilli sits at a gentle one out of three. It has a warm, fruity finish rather than the sharp jab of a bird's-eye chilli. If you want more heat without losing the colour, use Kashmiri chilli as your base and add a small amount of a hotter chilli alongside it.",
          "Whole dried pods will keep their colour for months in a sealed jar. Once ground, use them within three months and keep the pack away from the stove — steam is the enemy of every red powder.",
        ],
      },
      {
        heading: "Cooking with colour",
        paragraphs: [
          "Chilli powder burns easily because the pigment is fine. Never drop it into smoking oil. Instead, add it to a wet base — onions, tomatoes, yoghurt or a splash of water — and let it cook gently until the raw smell disappears and the oil begins to stain red.",
          "For a quick tandoori hue, mix a teaspoon with thick curd, ginger-garlic and a pinch of salt. In an hour, paneer or chicken takes on that unmistakable Kashmiri glow.",
        ],
        tip: "Blooming Kashmiri chilli powder in a tablespoon of water before adding it to hot oil keeps the colour vivid and prevents scorching.",
      },
    ],
    relatedProducts: [
      "kashmiri-chilli-powder",
      "kashmiri-red-chilli-whole",
      "tandoori-marinade-mix",
    ],
  },
  {
    slug: "sambar-masala-guide",
    title: "Sambar masala: what's in it, and how to build a better bowl",
    excerpt:
      "Roasted dal, fenugreek and curry leaf do the quiet work. A short guide to sambar masala — and the Sunday breakfast it belongs to.",
    category: "Masala 101",
    lesson: "Lesson 03",
    date: "2026-11-30",
    dateLabel: "30 Nov 2026",
    readTime: 4,
    image: "/images/spice-whole.jpg",
    imageAlt:
      "Whole Indian spices, dried red chillies and coriander laid out on a whitewashed table",
    tags: ["sambar", "south indian", "masala"],
    sections: [
      {
        heading: "The anatomy of a good sambar masala",
        paragraphs: [
          "A sambar masala is not just chilli powder with a fancy label. At its heart are roasted pulses — usually chana dal and toor dal — which give the blend body and a nutty sweetness. Fenugreek adds a gentle bitterness, coriander brings warmth, and dried curry leaf is the note that instantly says South India.",
          "Because each ingredient toasts at a different speed, we roast them separately before grinding. Skip that step and the fenugreek turns acrid while the dal stays raw; do it patiently and the blend smells like a kitchen on a Sunday morning.",
        ],
      },
      {
        heading: "Building the bowl",
        paragraphs: [
          "The broth of a sambar comes from tamarind, tomatoes and the water from cooked toor dal. Start with a small spoon of masala and build up — the flavour deepens as it simmers. A piece of jaggery balances the sourness, and a final tadka of mustard seeds, curry leaves and dried red chilli lifts everything.",
          "Use it beyond sambar too: a spoon in vegetable kootu, a quick rasam or even a stirred-through rice for lunch the next day.",
        ],
      },
      {
        heading: "How to make it taste restaurant-worthy",
        paragraphs: [
          "Roast your vegetables rather than boiling them to death, add the tamarind water in two stages, and finish with a generous drizzle of ghee or sesame oil. And never skip the resting time — sambar thickens, deepens and tastes better ten minutes after the flame goes off.",
        ],
        tip: "Soak a marble-sized ball of tamarind in half a cup of hot water for 15 minutes and squeeze it well; the liquid is your sour base, no store-bought paste needed.",
      },
    ],
    relatedProducts: ["sambar-masala", "turmeric-powder", "dry-ginger-powder"],
  },
  {
    slug: "kitchen-king-masala-guide",
    title: "Kitchen King masala: the everyday all-rounder",
    excerpt:
      "When you want one spoon to make a weekday sabzi taste considered, Kitchen King is the blend to reach for.",
    category: "Kitchen basics",
    lesson: "Lesson 04",
    date: "2026-11-27",
    dateLabel: "27 Nov 2026",
    readTime: 3,
    image: "/images/cat-curries.jpg",
    imageAlt: "A richly spiced Indian curry served with fresh naan bread",
    tags: ["kitchen king", "weeknight", "sabzi"],
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "Kitchen King is the mellow, friendly cousin of garam masala. Where garam masala is deep and smoky, Kitchen King is softer and sweeter, generous with coriander, fennel and dried fenugreek leaf. It is designed to be used in larger quantities as a base seasoning rather than a finishing dust.",
          "That makes it perfect for weeknights. A spoonful in a pan of mixed vegetables, paneer or rice adds layers without demanding that you pull out six different jars.",
        ],
      },
      {
        heading: "How to use it",
        paragraphs: [
          "Use one to two teaspoons per sabzi or paneer dish. Let it bloom in ghee with chopped tomatoes and a pinch of salt for a minute before adding the vegetables and a splash of water. The salt helps the tomatoes break down and keeps the spices from scorching.",
          "It is also excellent in pulao, khichdi and stuffed paratha fillings. A quarter teaspoon stirred into a bowl of curd with a little sugar makes an instant side for a spicy meal.",
        ],
      },
      {
        heading: "Where it fits on the shelf",
        paragraphs: [
          "Keep a jar near the stove for everyday cooking and a smaller jar of garam masala for finishing. Together they cover most of what an Indian home kitchen needs, alongside turmeric, chilli, coriander and cumin.",
        ],
        tip: "If a dish tastes flat, bloom a pinch of Kitchen King in ghee and stir it in at the end — it rounds off the edges without overpowering what is already there.",
      },
    ],
    relatedProducts: ["kitchen-king-masala", "garam-masala", "paneer-shahi-korma-mix"],
  },
  {
    slug: "royal-butter-chicken-at-home",
    title: "Royal butter chicken at home: the gravy, the patience, the plate",
    excerpt:
      "The dish that made our dining room famous starts with a slow tomato base and ends with a spoon of white butter. Here is how we do it.",
    category: "From our kitchen",
    date: "2026-11-24",
    dateLabel: "24 Nov 2026",
    readTime: 6,
    image: "/images/dish-butter-chicken.jpg",
    imageAlt:
      "Creamy butter chicken in a tomato-cashew gravy finished with white butter and coriander",
    tags: ["butter chicken", "recipe", "dinner"],
    sections: [
      {
        heading: "The restaurant secret is patience",
        paragraphs: [
          "A home cook usually simmers tomatoes for ten minutes and calls the gravy done. In our kitchen, the tomato base cooks for closer to forty — slowly, until it turns from red to a deep rust and the oil separates at the edges. That is where the sweetness comes from.",
          "The other half of the magic is the tandoor. Charring the chicken before it meets the gravy gives every bite a smoky edge. If you have a grill or air fryer, use it; a very hot pan works too.",
        ],
      },
      {
        heading: "Balancing the finish",
        paragraphs: [
          "Butter chicken should be rich but never heavy. We use cashews for body, a little smooth tomato puree for acidity, honey for a whisper of sweetness and kasuri methi at the very end to lift the whole dish. The cream goes in off the heat so it does not split.",
          "Grind your garam masala fresh if you can. A spoon of Rasvira garam masala, added after the gravy comes off the flame, keeps its perfume alive at the table.",
        ],
      },
    ],
    recipe: {
      title: "Rasvira-style Royal Butter Chicken",
      meta: "Serves 3–4 · 45 minutes (plus 2 hours marinating)",
      ingredients: [
        "500 g boneless chicken, cut into chunks",
        "3 tbsp thick yoghurt + 1 tsp Kashmiri chilli powder + 1 tsp ginger-garlic paste + ¼ tsp turmeric + salt",
        "6 ripe tomatoes, roughly chopped; 1 onion, sliced; 12 cashews",
        "2 tbsp butter + 1 tbsp oil; 1 tsp cumin seeds; 2 green cardamom pods; 1 small cinnamon stick",
        "1½ tsp Rasvira Garam Masala + 1 tsp Kashmiri chilli powder + 1 tsp coriander powder",
        "1 tsp honey; 3 tbsp cream; 1 tbsp crushed kasuri methi; white butter to finish",
      ],
      steps: [
        "Mix the yoghurt, chilli, ginger-garlic, turmeric and salt. Coat the chicken and rest in the fridge for at least two hours.",
        "Grill or air-fry the chicken at high heat until charred at the edges and just cooked. Set aside.",
        "In a heavy pan, warm butter and oil. Add cumin, cardamom and cinnamon, then the onion. Cook until golden.",
        "Add tomatoes, cashews and the ground spices. Cover and simmer on low for 30–35 minutes, stirring now and then, until the oil separates and the tomatoes taste sweet.",
        "Blend to a very smooth sauce and strain back into the pan. Add 100 ml water and the honey; simmer for 5 minutes.",
        "Add the charred chicken, then cream and crushed kasuri methi off the heat. Finish with a curl of white butter and serve with tandoori roti or jeera rice.",
      ],
      note: "Short on time? Our 5-Minute Royal Butter Chicken Mix gives you the same slow-cooked gravy base in five minutes.",
    },
    relatedProducts: [
      "royal-butter-chicken-mix",
      "garam-masala",
      "kashmiri-chilli-powder",
      "kitchen-king-masala",
    ],
  },
  {
    slug: "dum-biryani-at-home",
    title: "Dum biryani at home: seal the pot, keep the grains",
    excerpt:
      "Layered rice, saffron milk and a tight lid. The simple techniques that make a home dum biryani taste like a celebration.",
    category: "From our kitchen",
    date: "2026-11-21",
    dateLabel: "21 Nov 2026",
    readTime: 6,
    image: "/images/dish-biryani.jpg",
    imageAlt:
      "A steaming bowl of dum biryani with saffron rice, fried onions and spices",
    tags: ["biryani", "recipe", "dum"],
    sections: [
      {
        heading: "Rice is half the battle",
        paragraphs: [
          "Use aged long-grain basmati — fresh rice releases too much starch and turns sticky. Rinse it until the water runs almost clear, soak for twenty minutes and cook in plenty of salted water with whole spices until it is about seventy percent done. Drain it while it still has a bite; the rest of the cooking happens on dum.",
          "Never stir biryani rice after layering. A flat spoon, a light hand and a tight lid are all the technique you need.",
        ],
      },
      {
        heading: "Build the layers with confidence",
        paragraphs: [
          "The base is a thick, slow-cooked yakhni or vegetable masala — not watery. Spread it in the bottom of a heavy pot, layer the drained rice over it, then scatter fried onions, mint, coriander and a few saffron-soaked milk spoonfuls. Seal the lid with foil or dough so no steam escapes.",
          "Cook on a flat tawa over low heat for 25 minutes, then rest the pot off the flame for ten more. When you finally open the lid, the steam that rises is the whole point.",
        ],
      },
    ],
    recipe: {
      title: "Sunday Dum Biryani",
      meta: "Serves 4 · 1 hour (plus marinating)",
      ingredients: [
        "2 cups aged basmati rice, rinsed and soaked 20 minutes",
        "500 g chicken or 400 g mixed vegetables + 200 g paneer",
        "1 cup thick yoghurt + 2 tbsp Rasvira Shahi Biryani Masala + 1 tsp ginger-garlic paste + salt",
        "2 large onions, thinly sliced and fried until crisp",
        "3 tbsp ghee + 2 tbsp oil; 4 green cardamom pods, 2 black cardamom, 1 cinnamon stick, 4 cloves, 1 bay leaf",
        "¼ cup warm milk + a few saffron strands; mint and coriander leaves; 1 tbsp rose water",
      ],
      steps: [
        "Marinate the chicken or vegetables with yoghurt, biryani masala, ginger-garlic and salt for at least an hour.",
        "Boil the soaked rice in well-salted water with the whole spices until just seventy percent cooked, then drain.",
        "Heat ghee in a heavy pot and cook the marinated filling for 10 minutes until thick and glossy. Spread it evenly.",
        "Layer the drained rice on top. Press the rice lightly together, then pour over the saffron milk, rose water, fried onions, mint and coriander, and dot with ghee.",
        "Seal the lid tightly with foil or dough. Cook on a tawa over low heat for 25 minutes, then rest off the flame for 10 minutes before opening.",
        "Fluff gently with a flat spoon and serve with raita and mirchi ka salan.",
      ],
      note: "Our Shahi Biryani Masala already carries saffron and rose petals, so a little goes a long way.",
    },
    relatedProducts: [
      "shahi-biryani-masala",
      "aged-basmati-rice",
      "desi-ghee",
      "kashmiri-saffron",
    ],
  },
  {
    slug: "seven-spice-mistakes",
    title: "Seven quiet mistakes that dull your masala",
    excerpt:
      "Good spices do not need much help. They mostly need you to avoid a handful of habits that quietly strip away their aroma.",
    category: "Spice guides",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    readTime: 4,
    image: "/images/spice-market.jpg",
    imageAlt:
      "Metal bowls brimming with ground and whole Indian spices at a market stall",
    tags: ["kitchen tips", "spice storage", "cooking"],
    sections: [
      {
        heading: "The seven habits worth breaking",
        paragraphs: [
          "We have watched confident home cooks turn brilliant spices into a muddy, flat masala with a few easy-to-miss habits. None of them are dramatic; together they make the difference between a dish that sings and one that just tastes brown.",
        ],
        list: [
          "1. Cooking spices in smoking-hot oil. Ground spices scorch in seconds; let them bloom in ghee or oil that shimmers, not smokes, or add them to a wet base.",
          "2. Keeping the masala dabba next to the stove. Steam and radiant heat fade aroma fast. Store it a shelf away, in a dark cupboard.",
          "3. Using the same spoon for every jar. Damp spoons clump powders and carry moisture and flavours from jar to jar.",
          "4. Buying giant packs that take a year to finish. Buy smaller quantities, more often. Whole spices keep for twelve months; ground spices are best within three.",
          "5. Adding garam masala only at the start. Its delicate top notes disappear in long cooking, so hold back a pinch to stir in just before serving.",
          "6. Over-seasoning with too many blends at once. Two or three well-chosen spices let each one be tasted; six blends make a crowd with nothing to say.",
          "7. Grinding cold spices straight from the fridge. Let pods and seeds come to room temperature before grinding so the oils are fluid and aromatic.",
        ],
      },
      {
        heading: "A two-minute habit that changes everything",
        paragraphs: [
          "Before you start cooking, take out the spices you need and smell each one. If the aroma is faint or dusty, your dish will be too. If you cannot remember when you bought a powder, treat yourself to a fresh pack — the difference is more immediate than any new gadget.",
        ],
        tip: "Label the lid of each jar with the date you opened it. A strip of masking tape is all it takes.",
      },
    ],
    relatedProducts: ["garam-masala", "roasted-cumin-powder", "whole-cumin"],
  },
  {
    slug: "cumin-seeds-vs-powder",
    title: "Cumin seeds vs cumin powder: when each earns its spoon",
    excerpt:
      "They come from the same seed but behave completely differently in the pan. Here is how to choose between jeera and bhuna jeera.",
    category: "Know your spice",
    date: "2026-11-15",
    dateLabel: "15 Nov 2026",
    readTime: 3,
    image: "/images/hero-spices.jpg",
    imageAlt: "Bowls of cumin seeds and other whole spices at an Indian market",
    tags: ["cumin", "jeera", "spices 101"],
    sections: [
      {
        heading: "Whole seeds: the opening note",
        paragraphs: [
          "Whole cumin seeds need heat to wake up. Drop them into ghee or oil for a tadka and they crackle, turn a shade darker and release a round, nutty aroma that becomes the foundation of the dish. Use them at the start — for dal, jeera rice, aloo sabzi and curries.",
          "Because they are seeds, they release their perfume slowly and keep it through a long simmer. That makes them ideal for the first layer of almost any Indian dish.",
        ],
      },
      {
        heading: "Powder: the finishing note",
        paragraphs: [
          "Cumin powder, especially our slow-roasted bhuna jeera, is all top note. It is bright, toasty and immediate, which makes it perfect for dishes that will not be cooked long: raita, chaat, chaas, salads and grilled vegetables.",
          "Adding roasted cumin powder early in cooking wastes its charm. Warm the dish first, then dust it on at the end, or stir it into hot ghee and pour the tempering over at the table.",
        ],
      },
      {
        heading: "Can you swap one for the other?",
        paragraphs: [
          "In an emergency, use a pinch of cumin powder in a tadka, but add it after the onions so it does not burn. Never substitute whole seeds for powder in a raita or chaat — the texture and the fresh perfume are the whole point.",
        ],
        tip: "Toast whole cumin in a dry pan until it smells nutty, then grind it fresh with a mortar and pestle. Two minutes, and better than any pre-ground powder.",
      },
    ],
    relatedProducts: ["whole-cumin", "roasted-cumin-powder", "chaat-masala"],
  },
  {
    slug: "samosa-chaat-for-a-crowd",
    title: "Samosa chaat for a crowd: crisp, cold, tangy, fast",
    excerpt:
      "Warm samosas, chilled yoghurt, three chutneys and a generous storm of sev. The easiest party plate we know.",
    category: "From our kitchen",
    date: "2026-11-12",
    dateLabel: "12 Nov 2026",
    readTime: 4,
    image: "/images/dish-samosa.jpg",
    imageAlt:
      "Crisp samosas topped with chole, yoghurt, sev and pomegranate",
    tags: ["chaat", "recipe", "party"],
    sections: [
      {
        heading: "The assembly-line approach",
        paragraphs: [
          "Chaat is all about contrast: hot and cold, crisp and creamy, sweet and sharp. To keep the samosas crisp, assemble each plate just before it goes to the table. Set out bowls of everything else and let people build their own — it is half the fun.",
          "Our kitchen uses ajwain in the samosa dough and our Amritsari chaat masala in both the chole and the yoghurt. A little tamarind and mint on top, a handful of sev, a scattering of pomegranate seeds — done.",
        ],
      },
    ],
    recipe: {
      title: "Amritsari Samosa Chaat",
      meta: "Serves 4 · 20 minutes",
      ingredients: [
        "8 small samosas (fried or air-fried until crisp and hot)",
        "1 cup cooked chole, gently reheated with 1 tsp Rasvira Chaat Masala and ½ tsp roasted cumin powder",
        "1½ cups chilled whisked yoghurt + ½ tsp Chaat Masala + a pinch of sugar",
        "4 tbsp tamarind chutney; 4 tbsp mint-coriander chutney",
        "1 cup fine sev; 1 small red onion, finely chopped; 2 tbsp coriander, chopped",
        "2 tbsp pomegranate seeds; 1 tsp roasted cumin powder; extra chaat masala to finish",
      ],
      steps: [
        "Season the chole with chaat masala and roasted cumin and keep it warm. Whisk the yoghurt with salt, sugar and chaat masala and keep it cold.",
        "Break two samosas into a wide bowl or plate. Spoon over the warm chole.",
        "Drizzle generously with whisked yoghurt, tamarind chutney and mint chutney.",
        "Scatter over the onion, sev, coriander and pomegranate. Finish with a dusting of roasted cumin powder and chaat masala, and serve immediately.",
      ],
      note: "Make it a meal: add a cup of cooked chana, some diced boiled potato and a few crisp sev pieces.",
    },
    relatedProducts: ["chaat-masala", "roasted-cumin-powder", "seasoning-trio"],
  },
  {
    slug: "masala-chai-ritual",
    title: "Masala chai: a small daily ritual, done right",
    excerpt:
      "Crush the spices fresh, boil the tea twice and never rush the milk. A cup of chai that tastes like a Jaipur morning.",
    category: "Rituals",
    date: "2026-11-09",
    dateLabel: "9 Nov 2026",
    readTime: 3,
    image: "/images/hero-spices.jpg",
    imageAlt:
      "Bowls of whole chai spices — cardamom, cinnamon and cloves — at a market stall",
    tags: ["chai", "ritual", "recipe"],
    sections: [
      {
        heading: "Why the little details matter",
        paragraphs: [
          "Chai is not a complicated drink, which is exactly why it deserves care. Bruising the ginger and cardamom before they hit the pan releases their oils. Boiling the tea leaves in water first gives the cup its deep colour and body; adding milk too early can make it taste weak and milky.",
          "In our kitchen, the chai masala is ground fresh every week — cardamom-forward with ginger, clove, cinnamon and a whisper of black pepper. Every cup is a tiny pause in the middle of a busy service.",
        ],
      },
    ],
    recipe: {
      title: "The Rasvira Kitchen Chai",
      meta: "Makes 2 small cups · 10 minutes",
      ingredients: [
        "1 cup water",
        "2 tsp strong CTC tea leaves (or 2 tea bags)",
        "1½ inch ginger, lightly crushed",
        "½ tsp Rasvira Cutting Chai Masala",
        "1 cup full-fat milk",
        "Sugar to taste",
      ],
      steps: [
        "Bring the water to a boil with the crushed ginger and chai masala. Simmer for one minute so the spices open up.",
        "Add the tea leaves and boil for 45 seconds until the water is deep amber.",
        "Pour in the milk and bring to a rolling boil on medium heat, then lower the flame and simmer for 2–3 minutes until the chai turns a rich caramel colour.",
        "Add sugar, raise the flame briefly for one final boil, then strain into cups through a fine sieve.",
      ],
      note: "For a lighter evening cup, skip the sugar and use a few strands of saffron instead.",
    },
    relatedProducts: [
      "chai-masala",
      "green-cardamom",
      "dry-ginger-powder",
      "kashmiri-saffron",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 3): Article[] {
  const current = getArticle(slug);
  if (!current) return articles.slice(0, limit);
  const sameCategory = articles.filter(
    (article) => article.slug !== slug && article.category === current.category,
  );
  const others = articles.filter(
    (article) => article.slug !== slug && article.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getFeaturedArticles(limit = 3): Article[] {
  const withLessons = articles.filter((article) => article.lesson);
  return [...withLessons, ...articles.filter((article) => !article.lesson)].slice(
    0,
    limit,
  );
}

export function getLatestArticles(limit = 4): Article[] {
  return articles.slice(0, limit);
}
