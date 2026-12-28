import {
  ARTICLE_CATEGORIES,
  type ArticleCategory,
} from "./journal-categories";

export { ARTICLE_CATEGORIES };
export type { ArticleCategory };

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
  publishAt?: string;
  readTime: number;
  image: string;
  imageAlt: string;
  tags: string[];
  sections: ArticleSection[];
  contentHtml?: string;
  visitUrl?: string;
  videoUrl?: string;
  recipe?: ArticleRecipe;
  relatedProducts: string[];
};

export const articles: Article[] = [
  {
    slug: "turmeric-powder-guide",
    title: "Turmeric powder: how to pick a good haldi and use it",
    excerpt:
      "Colour is not the most important thing about turmeric. Here is how to spot fresh, stone-ground haldi and bring out its warm, peppery taste.",
    category: "Know your spice",
    lesson: "Lesson 01",
    date: "2026-12-07",
    dateLabel: "7 Dec 2026",
    readTime: 4,
    image: "/images/journal-spices.jpg",
    imageAlt:
      "Bowls of yellow turmeric, red chilli, coriander and whole Indian spices with wooden spoons",
    tags: ["turmeric", "haldi", "spices 101"],
    sections: [
      {
        heading: "What a good haldi smells like",
        paragraphs: [
          "Hold a spoon of turmeric near your nose. Fresh, well-ground haldi smells like earth with a little pepper and a slight citrus smell at the back of your throat. If it has no smell, or smells like old cupboard dust, its oils are already gone.",
          "Colour tells you only half the story. A deep, slightly uneven gold usually means whole turmeric fingers were ground slowly. Bright neon yellow often means it was polished or colour was added — we never do this in our kitchen.",
        ],
      },
      {
        heading: "Why slow grinding matters",
        paragraphs: [
          "Turmeric comes from a root, not a seed. Its colour and smell are in its light oils. Fast factory mills make heat, and heat burns those oils away. Our stone chakki grinds the dried fingers at low heat, so the powder keeps its natural warmth and stays golden in a hot pan.",
          "We grind in small batches because turmeric is best in the first few weeks after grinding. A 100 g pack used up in a month will always be better than a kilo that sits in the cupboard till Diwali.",
        ],
      },
      {
        heading: "How to cook with it",
        paragraphs: [
          "Turmeric needs a little fat and gentle heat to release its flavour. Add a quarter teaspoon to hot ghee or oil before the onions go in, or stir it into dal with a spoon of ghee just before you cover the pot.",
          "For golden milk, mix it into warm milk with a little crushed black pepper and a little jaggery. The pepper is not just for show — it helps your body take in curcumin, the natural yellow part of turmeric that is known for its benefits.",
        ],
        tip: "A pinch of turmeric in a pot of rice turns the grains light gold and adds a mild, natural taste that goes very well with rajma or chole.",
      },
    ],
    relatedProducts: ["turmeric-powder", "garam-masala", "golden-haldi-blend"],
  },
  {
    slug: "kashmiri-chilli-powder-guide",
    title: "Kashmiri chilli powder: colour first, mild heat second",
    excerpt:
      "The secret behind a bright red rogan josh, a deep red butter chicken and a tandoori plate that looks as good as it tastes.",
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
          "Most chilli powders are made for heat. Kashmiri chilli is made for colour. The long, wrinkled pods grow in cooler valleys, are dried slowly in the sun and ground into a powder that turns gravies a deep, bright red without making your tongue burn much.",
          "That is why our chefs use it in dishes that should look festive without being too hot: butter chicken, tandoori marinades, rogan josh, dum aloo and even simple jeera aloo.",
        ],
      },
      {
        heading: "How to judge the heat",
        paragraphs: [
          "On our heat scale, Kashmiri chilli is a mild one out of three. It has a warm, fruity finish, not the sharp bite of a bird's-eye chilli. If you want more heat without losing the colour, use Kashmiri chilli as your base and add a small amount of a hotter chilli with it.",
          "Whole dried pods keep their colour for months in a sealed jar. Once ground, use them within three months and keep the pack away from the stove — steam spoils every red powder.",
        ],
      },
      {
        heading: "Cooking with colour",
        paragraphs: [
          "Chilli powder burns easily because it is very fine. Never put it into smoking-hot oil. Instead, add it to a wet base — onions, tomatoes, yoghurt or a splash of water — and cook it gently until the raw smell goes away and the oil starts to turn red.",
          "For a quick tandoori colour, mix a teaspoon with thick curd, ginger-garlic and a pinch of salt. In an hour, paneer or chicken gets that special Kashmiri red glow.",
        ],
        tip: "Mixing Kashmiri chilli powder with a tablespoon of water before adding it to hot oil keeps the colour bright and stops it from burning.",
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
    title: "Sambar masala: what's in it, and how to make a better bowl",
    excerpt:
      "Roasted dal, fenugreek and curry leaf do the quiet work. A short guide to sambar masala — and the Sunday breakfast it belongs to.",
    category: "Masala 101",
    lesson: "Lesson 03",
    date: "2026-11-30",
    dateLabel: "30 Nov 2026",
    readTime: 4,
    image: "/images/spice-whole.jpg",
    imageAlt:
      "Whole Indian spices, dried red chillies and coriander on a white table",
    tags: ["sambar", "south indian", "masala"],
    sections: [
      {
        heading: "What is inside a good sambar masala",
        paragraphs: [
          "Sambar masala is not just chilli powder with a fancy label. Its main parts are roasted pulses — usually chana dal and toor dal — which give the mix body and a nutty sweetness. Fenugreek adds a light bitterness, coriander brings warmth, and dried curry leaf gives the smell that instantly reminds you of South India.",
          "Each ingredient roasts at a different speed, so we roast them separately before grinding. If you skip this step, the fenugreek turns bitter and the dal stays raw. If you do it patiently, the mix smells like a kitchen on a Sunday morning.",
        ],
      },
      {
        heading: "Making the bowl",
        paragraphs: [
          "The liquid of a sambar comes from tamarind, tomatoes and the water from cooked toor dal. Start with a small spoon of masala and add more as you go — the taste gets deeper as it simmers. A piece of jaggery balances the sour taste, and a final tadka of mustard seeds, curry leaves and dried red chilli brings it all together.",
          "Use it for more than sambar: a spoon in vegetable kootu, a quick rasam or even mixed into rice for lunch the next day.",
        ],
      },
      {
        heading: "How to make it taste like a restaurant's",
        paragraphs: [
          "Roast your vegetables instead of boiling them too long, add the tamarind water in two steps, and finish with a good drizzle of ghee or sesame oil. Never skip the resting time — sambar gets thicker, deeper in taste and better ten minutes after the flame is off.",
        ],
        tip: "Soak a small ball of tamarind in half a cup of hot water for 15 minutes and squeeze it well. That liquid is your sour base — no shop-bought paste needed.",
      },
    ],
    relatedProducts: ["sambar-masala", "turmeric-powder", "dry-ginger-powder"],
  },
  {
    slug: "kitchen-king-masala-guide",
    title: "Kitchen King masala: the everyday all-purpose masala",
    excerpt:
      "When you want one spoon to make a weekday sabzi taste special, Kitchen King is the blend to use.",
    category: "Kitchen basics",
    lesson: "Lesson 04",
    date: "2026-11-27",
    dateLabel: "27 Nov 2026",
    readTime: 3,
    image: "/images/cat-curries.jpg",
    imageAlt: "A spicy Indian curry served with fresh naan bread",
    tags: ["kitchen king", "weeknight", "sabzi"],
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "Kitchen King is the mild, friendly cousin of garam masala. Garam masala is deep and smoky, while Kitchen King is softer and sweeter, with lots of coriander, fennel and dried fenugreek leaf. It is made to be used in bigger amounts as a base masala, not just a sprinkle at the end.",
          "That makes it perfect for weeknights. A spoonful in a pan of mixed vegetables, paneer or rice adds many layers of taste without needing six different jars.",
        ],
      },
      {
        heading: "How to use it",
        paragraphs: [
          "Use one to two teaspoons for a sabzi or paneer dish. Let it cook in ghee with chopped tomatoes and a pinch of salt for a minute before adding the vegetables and a splash of water. The salt helps the tomatoes break down and stops the spices from burning.",
          "It is also very good in pulao, khichdi and stuffed paratha fillings. A quarter teaspoon mixed into a bowl of curd with a little sugar makes a quick side for a spicy meal.",
        ],
      },
      {
        heading: "Where it fits on the shelf",
        paragraphs: [
          "Keep a jar near the stove for everyday cooking and a smaller jar of garam masala for finishing. Together they cover most of what an Indian home kitchen needs, along with turmeric, chilli, coriander and cumin.",
        ],
        tip: "If a dish tastes flat, cook a pinch of Kitchen King in ghee and stir it in at the end — it smooths out the taste without hiding what is already there.",
      },
    ],
    relatedProducts: ["kitchen-king-masala", "garam-masala", "paneer-shahi-korma-mix"],
  },
  {
    slug: "royal-butter-chicken-at-home",
    title: "Royal butter chicken at home: the gravy, the patience, the plate",
    excerpt:
      "The dish that made our dining room famous starts with a slow tomato base and ends with a spoon of white butter. Here is how we make it.",
    category: "From our kitchen",
    date: "2026-11-24",
    dateLabel: "24 Nov 2026",
    readTime: 6,
    image: "/images/dish-butter-chicken.jpg",
    imageAlt:
      "Creamy butter chicken in a tomato-cashew gravy with white butter and coriander",
    tags: ["butter chicken", "recipe", "dinner"],
    sections: [
      {
        heading: "The restaurant secret is patience",
        paragraphs: [
          "A home cook usually simmers tomatoes for ten minutes and thinks the gravy is done. In our kitchen, the tomato base cooks for about forty minutes — slowly, until it changes from red to a deep brown-red and the oil separates at the edges. That is where the sweetness comes from.",
          "The other half of the magic is the tandoor. Burning the chicken a little before it goes into the gravy gives every bite a smoky taste. If you have a grill or air fryer, use it; a very hot pan works too.",
        ],
      },
      {
        heading: "Balancing the finish",
        paragraphs: [
          "Butter chicken should be rich but never heavy. We use cashews for body, a little smooth tomato puree for sourness, honey for a touch of sweetness and kasuri methi at the very end to bring the whole dish together. Add the cream off the heat so it does not split.",
          "Grind your garam masala fresh if you can. A spoon of Rasvira garam masala added after the gravy is off the flame keeps its smell fresh at the table.",
        ],
      },
    ],
    recipe: {
      title: "Rasvira-style Royal Butter Chicken",
      meta: "Serves 3–4 · 45 minutes (plus 2 hours marinating)",
      ingredients: [
        "500 g boneless chicken, cut into pieces",
        "3 tbsp thick yoghurt + 1 tsp Kashmiri chilli powder + 1 tsp ginger-garlic paste + ¼ tsp turmeric + salt",
        "6 ripe tomatoes, roughly chopped; 1 onion, sliced; 12 cashews",
        "2 tbsp butter + 1 tbsp oil; 1 tsp cumin seeds; 2 green cardamom pods; 1 small cinnamon stick",
        "1½ tsp Rasvira Garam Masala + 1 tsp Kashmiri chilli powder + 1 tsp coriander powder",
        "1 tsp honey; 3 tbsp cream; 1 tbsp crushed kasuri methi; white butter to finish",
      ],
      steps: [
        "Mix the yoghurt, chilli, ginger-garlic, turmeric and salt. Coat the chicken and keep it in the fridge for at least two hours.",
        "Grill or air-fry the chicken on high heat until the edges are charred and the chicken is just cooked. Set it aside.",
        "In a heavy pan, warm the butter and oil. Add cumin, cardamom and cinnamon, then the onion. Cook until golden.",
        "Add the tomatoes, cashews and ground spices. Cover and simmer on low for 30–35 minutes, stirring now and then, until the oil separates and the tomatoes taste sweet.",
        "Blend to a very smooth sauce and strain it back into the pan. Add 100 ml water and the honey; simmer for 5 minutes.",
        "Add the charred chicken, then the cream and crushed kasuri methi off the heat. Finish with a piece of white butter and serve with tandoori roti or jeera rice.",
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
    title: "Dum biryani at home: seal the pot, keep the rice grains whole",
    excerpt:
      "Layered rice, saffron milk and a tight lid. The simple tricks that make a home dum biryani taste like a celebration.",
    category: "From our kitchen",
    date: "2026-11-21",
    dateLabel: "21 Nov 2026",
    readTime: 6,
    image: "/images/dish-biryani.jpg",
    imageAlt:
      "A hot bowl of dum biryani with saffron rice, fried onions and spices",
    tags: ["biryani", "recipe", "dum"],
    sections: [
      {
        heading: "Rice is half the job",
        paragraphs: [
          "Use aged long-grain basmati — fresh rice gives out too much starch and turns sticky. Wash it until the water is almost clear, soak for twenty minutes and cook it in plenty of salted water with whole spices until it is about seventy percent done. Drain it while it still has a slight bite; the rest of the cooking happens on dum.",
          "Never stir biryani rice after layering. A flat spoon, a light hand and a tight lid are all the skill you need.",
        ],
      },
      {
        heading: "Make the layers without worry",
        paragraphs: [
          "The base is a thick, slow-cooked yakhni or vegetable masala — not watery. Spread it in the bottom of a heavy pot, put the drained rice on top in layers, then add fried onions, mint, coriander and a few spoons of saffron milk. Seal the lid with foil or dough so no steam escapes.",
          "Cook on a flat tawa on low heat for 25 minutes, then leave the pot off the flame for ten more minutes. When you finally open the lid, the steam that comes up is the best part.",
        ],
      },
    ],
    recipe: {
      title: "Sunday Dum Biryani",
      meta: "Serves 4 · 1 hour (plus marinating)",
      ingredients: [
        "2 cups aged basmati rice, washed and soaked for 20 minutes",
        "500 g chicken or 400 g mixed vegetables + 200 g paneer",
        "1 cup thick yoghurt + 2 tbsp Rasvira Shahi Biryani Masala + 1 tsp ginger-garlic paste + salt",
        "2 large onions, thinly sliced and fried until crisp",
        "3 tbsp ghee + 2 tbsp oil; 4 green cardamom pods, 2 black cardamom, 1 cinnamon stick, 4 cloves, 1 bay leaf",
        "¼ cup warm milk + a few saffron strands; mint and coriander leaves; 1 tbsp rose water",
      ],
      steps: [
        "Marinate the chicken or vegetables with yoghurt, biryani masala, ginger-garlic and salt for at least an hour.",
        "Boil the soaked rice in well-salted water with the whole spices until it is just seventy percent cooked, then drain it.",
        "Heat ghee in a heavy pot and cook the marinated filling for 10 minutes until it is thick and shiny. Spread it evenly.",
        "Put the drained rice on top in layers. Press the rice lightly together, then pour over the saffron milk, rose water, fried onions, mint and coriander, and add small pieces of ghee.",
        "Seal the lid tightly with foil or dough. Cook on a tawa on low heat for 25 minutes, then rest off the flame for 10 minutes before opening.",
        "Mix gently with a flat spoon and serve with raita and mirchi ka salan.",
      ],
      note: "Our Shahi Biryani Masala already has saffron and rose petals, so a little goes a long way.",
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
    title: "Seven small mistakes that make your masala lose its taste",
    excerpt:
      "Good spices do not need much help. Mostly, they just need you to avoid a few habits that slowly take away their smell.",
    category: "Spice guides",
    date: "2026-11-18",
    dateLabel: "18 Nov 2026",
    readTime: 4,
    image: "/images/spice-market.jpg",
    imageAlt:
      "Metal bowls full of ground and whole Indian spices at a market stall",
    tags: ["kitchen tips", "spice storage", "cooking"],
    sections: [
      {
        heading: "The seven habits to leave behind",
        paragraphs: [
          "We have seen confident home cooks turn good spices into a dull, flat masala because of a few easy-to-miss habits. None of them are big; together they make the difference between a dish that tastes great and one that just tastes brown.",
        ],
        list: [
          "1. Cooking spices in smoking-hot oil. Ground spices burn in seconds; let them cook in ghee or oil that shines, not smokes, or add them to a wet base.",
          "2. Keeping the masala dabba next to the stove. Steam and heat from the stove make the smell fade fast. Store it on a shelf away from the stove, in a dark cupboard.",
          "3. Using the same spoon for every jar. Wet spoons make powders clump and carry moisture and flavours from one jar to another.",
          "4. Buying very big packs that take a year to finish. Buy smaller amounts, more often. Whole spices last twelve months; ground spices are best within three.",
          "5. Adding garam masala only at the start. Its light, fresh smell disappears in long cooking, so save a pinch to stir in just before serving.",
          "6. Adding too many different blends at once. Two or three well-chosen spices let each one be tasted; six blends make a crowd with nothing special.",
          "7. Grinding cold spices straight from the fridge. Let pods and seeds come to room temperature before grinding so the oils flow and smell strong.",
        ],
      },
      {
        heading: "A two-minute habit that changes everything",
        paragraphs: [
          "Before you start cooking, take out the spices you need and smell each one. If the smell is faint or dusty, your dish will be too. If you cannot remember when you bought a powder, treat yourself to a fresh pack — the difference shows faster than any new gadget.",
        ],
        tip: "Write the date you opened each jar on its lid. A strip of masking tape is all you need.",
      },
    ],
    relatedProducts: ["garam-masala", "roasted-cumin-powder", "whole-cumin"],
  },
  {
    slug: "cumin-seeds-vs-powder",
    title: "Cumin seeds vs cumin powder: when to use each one",
    excerpt:
      "They come from the same seed but act very differently in the pan. Here is how to choose between jeera and bhuna jeera.",
    category: "Know your spice",
    date: "2026-11-15",
    dateLabel: "15 Nov 2026",
    readTime: 3,
    image: "/images/hero-spices.jpg",
    imageAlt: "Bowls of cumin seeds and other whole spices at an Indian market",
    tags: ["cumin", "jeera", "spices 101"],
    sections: [
      {
        heading: "Whole seeds: best at the start",
        paragraphs: [
          "Whole cumin seeds need heat to wake up. Put them into ghee or oil for a tadka and they crackle, turn a little darker and give out a warm, nutty smell that becomes the base of the dish. Use them at the start — for dal, jeera rice, aloo sabzi and curries.",
          "Because they are seeds, they give out their smell slowly and keep it through a long simmer. That makes them perfect for the first layer of almost any Indian dish.",
        ],
      },
      {
        heading: "Powder: the finishing touch",
        paragraphs: [
          "Cumin powder, especially our slow-roasted bhuna jeera, gives its flavour right away. It is bright, toasty and strong, which makes it perfect for dishes that are not cooked for long: raita, chaat, chaas, salads and grilled vegetables.",
          "Adding roasted cumin powder early in cooking wastes its best quality. Warm the dish first, then sprinkle it on at the end, or stir it into hot ghee and pour it over at the table.",
        ],
      },
      {
        heading: "Can you swap one for the other?",
        paragraphs: [
          "In an emergency, use a pinch of cumin powder in a tadka, but add it after the onions so it does not burn. Never use whole seeds instead of powder in a raita or chaat — the texture and fresh smell are the whole point.",
        ],
        tip: "Roast whole cumin in a dry pan until it smells nutty, then grind it fresh with a mortar and pestle. Two minutes, and better than any ready-made powder.",
      },
    ],
    relatedProducts: ["whole-cumin", "roasted-cumin-powder", "chaat-masala"],
  },
  {
    slug: "samosa-chaat-for-a-crowd",
    title: "Samosa chaat for a crowd: crisp, cold, sour and quick",
    excerpt:
      "Warm samosas, chilled yoghurt, three chutneys and a big handful of sev. The easiest party dish we know.",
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
        heading: "How to put it together fast",
        paragraphs: [
          "Chaat is all about contrast: hot and cold, crisp and creamy, sweet and sour. To keep the samosas crisp, make each plate just before it goes to the table. Put bowls of everything else on the table and let people make their own — that is half the fun.",
          "Our kitchen uses ajwain in the samosa dough and our Amritsari chaat masala in both the chole and the yoghurt. A little tamarind and mint on top, a handful of sev, a few pomegranate seeds — done.",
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
        "Mix the chole with chaat masala and roasted cumin and keep it warm. Whisk the yoghurt with salt, sugar and chaat masala and keep it cold.",
        "Break two samosas into a wide bowl or plate. Spoon the warm chole over them.",
        "Pour over a good amount of whisked yoghurt, tamarind chutney and mint chutney.",
        "Sprinkle over the onion, sev, coriander and pomegranate. Finish with a little roasted cumin powder and chaat masala, and serve right away.",
      ],
      note: "Make it a full meal: add a cup of cooked chana, some diced boiled potato and a few crisp sev pieces.",
    },
    relatedProducts: ["chaat-masala", "roasted-cumin-powder", "seasoning-trio"],
  },
  {
    slug: "masala-chai-ritual",
    title: "Masala chai: a small daily habit, made right",
    excerpt:
      "Crush the spices fresh, boil the tea twice and never hurry the milk. A cup of chai that tastes like a Mumbai morning.",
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
        heading: "Why the small details matter",
        paragraphs: [
          "Chai is not a complicated drink, which is why it deserves care. Crushing the ginger and cardamom a little before they go into the pan releases their oils. Boiling the tea leaves in water first gives the cup its deep colour and body; adding milk too early can make it taste weak and too milky.",
          "In our kitchen, the chai masala is ground fresh every week — lots of cardamom with ginger, clove, cinnamon and a little black pepper. Every cup is a short break in the middle of a busy day.",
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
        "Boil the water with the crushed ginger and chai masala. Simmer for one minute so the spices open up.",
        "Add the tea leaves and boil for 45 seconds until the water is deep amber.",
        "Pour in the milk and bring to a full boil on medium heat, then lower the flame and simmer for 2–3 minutes until the chai turns a rich brown colour.",
        "Add sugar, raise the flame briefly for one last boil, then strain into cups through a fine sieve.",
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
