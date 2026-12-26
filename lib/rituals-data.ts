export type RitualCategory =
  | "Gut & after-meal care"
  | "Sleep & wind-down"
  | "Seasonal care"
  | "Women's everyday nourishment"
  | "Period-day comfort";

export type Ritual = {
  id: string;
  name: string;
  category: RitualCategory;
  shortCategory: string;
  intro: string;
  time: string;
  serves: string;
  recipeTitle: string;
  ingredients: string[];
  steps: string[];
  note: string;
  productSlugs: string[];
  image: string;
  imageAlt: string;
  tone: string;
};

export const rituals: Ritual[] = [
  {
    id: "after-meal-ease",
    name: "After-Meal Ease",
    category: "Gut & after-meal care",
    shortCategory: "After meals",
    intro:
      "Your familiar finish to a meal. Three kitchen favourites for a fragrant cup and a few refreshing everyday recipes.",
    time: "8 minutes",
    serves: "Makes 1 cup",
    recipeTitle: "Fennel after-meal cup",
    ingredients: [
      "½ tsp fennel seeds (saunf)",
      "¼ tsp cumin seeds (jeera)",
      "A small pinch of ajwain",
      "250 ml water",
    ],
    steps: [
      "Bring the water to a boil with the fennel, cumin and ajwain.",
      "Cover the pan and steep over low heat for 6 minutes.",
      "Strain into a cup and sip warm after lunch or dinner.",
    ],
    note:
      "A comforting traditional after-meal preparation. This is a daily ritual, not a treatment for bloating or digestion.",
    productSlugs: ["fennel-seeds", "whole-cumin", "ajwain"],
    image: "/images/spice-whole.jpg",
    imageAlt:
      "Whole fennel, cumin and ajwain among spices on a whitewashed table",
    tone: "#E6EDD9",
  },
  {
    id: "evening-unwind",
    name: "Evening Unwind",
    category: "Sleep & wind-down",
    shortCategory: "Evening",
    intro:
      "A slower evening starts with a fragrant cup. Choose a light fennel-cardamom infusion or gently spiced saffron milk.",
    time: "8 minutes",
    serves: "Makes 1 cup",
    recipeTitle: "Fennel-cardamom evening cup",
    ingredients: [
      "½ tsp fennel seeds (saunf)",
      "1 green cardamom pod, lightly crushed",
      "250 ml water",
      "A few saffron strands for the milk version (optional)",
    ],
    steps: [
      "Bruise the cardamom pod and fennel seeds with the back of a spoon.",
      "Steep in freshly boiled water for 7 minutes, keeping the cup covered.",
      "Strain and sip slowly. For a richer version, simmer the same spices in warm milk with saffron instead of water.",
    ],
    note:
      "Naturally caffeine-free when made without tea. This ritual is not a treatment for insomnia.",
    productSlugs: ["green-cardamom", "fennel-seeds", "kashmiri-saffron"],
    image: "/images/hero-spices.jpg",
    imageAlt:
      "Bowls of whole fennel, cardamom and warming spices at a market stall",
    tone: "#F2E3C8",
  },
  {
    id: "golden-care",
    name: "Golden Care",
    category: "Seasonal care",
    shortCategory: "Golden cup",
    intro:
      "Your golden cup for changing seasons. Our six-spice haldi blend meets warm milk — add a few strands of kesar when you want to make the moment special.",
    time: "3 minutes",
    serves: "Makes 1 cup",
    recipeTitle: "Golden haldi milk",
    ingredients: [
      "½ tsp Golden Haldi Blend",
      "200 ml whole milk (or almond milk)",
      "A few saffron strands, optional",
      "Honey or jaggery, to taste",
    ],
    steps: [
      "Warm the milk in a small pan until it begins to steam.",
      "Whisk in the Golden Haldi Blend and saffron strands. Simmer gently for 2 minutes.",
      "Cool for a minute, stir in honey or jaggery and pour into your favourite cup.",
    ],
    note:
      "A warm everyday drink. Saffron adds fragrance and colour; leave it out if you prefer.",
    productSlugs: ["golden-haldi-blend", "kashmiri-saffron"],
    image: "/images/spice-ground.jpg",
    imageAlt:
      "Golden turmeric and warming spices ground on stone beside coriander seeds",
    tone: "#F6E5C5",
  },
  {
    id: "everyday-nourish",
    name: "Everyday Nourish",
    category: "Women's everyday nourishment",
    shortCategory: "Everyday meals",
    intro:
      "A little everyday care, one spoon at a time. Toast, grind and sprinkle over bowls, dal, dips and vegetables.",
    time: "10 minutes",
    serves: "Makes a small batch",
    recipeTitle: "Sesame finishing sprinkle",
    ingredients: [
      "2 tbsp white sesame seeds (safed til)",
      "2 tbsp black sesame seeds (kala til)",
      "½ tsp cumin seeds (jeera)",
    ],
    steps: [
      "Toast all three seeds in a dry pan over medium heat until fragrant and the sesame begins to pop, about 3 minutes.",
      "Cool completely, then crush coarsely in a mortar or spice grinder.",
      "Store in a clean jar and sprinkle over dal, curd bowls, cooked greens and roasted vegetables.",
    ],
    note:
      "Contains sesame. Enjoy as part of everyday meals — this is a nourishing habit, not a treatment for nutrient deficiencies or hormonal conditions.",
    productSlugs: ["white-sesame", "black-sesame", "whole-cumin"],
    image: "/images/spice-market.jpg",
    imageAlt:
      "Bowls of sesame seeds and whole spices arranged at an Indian spice stall",
    tone: "#E9E4CF",
  },
  {
    id: "comfort-days",
    name: "Comfort Days",
    category: "Period-day comfort",
    shortCategory: "Comfort",
    intro:
      "Something warm for the days you need extra care. A ginger-and-fennel cup and a little time for yourself.",
    time: "8 minutes",
    serves: "Makes 1 cup",
    recipeTitle: "Ginger-fennel comfort cup",
    ingredients: [
      "½ tsp fennel seeds (saunf)",
      "1 green cardamom pod, lightly crushed",
      "A small pinch of dry ginger powder (saunth)",
      "250 ml water",
      "A drop of honey, optional",
    ],
    steps: [
      "Combine the water, fennel, cardamom and dry ginger in a small pan.",
      "Bring to a gentle boil, then lower the heat and simmer for 5 minutes.",
      "Strain into a cup, let it cool slightly and add honey if you like. Wrap your hands around it and take five.",
    ],
    note:
      "A gentle comfort ritual, not a proven remedy for period pain. Dry ginger can aggravate heartburn for some people — skip it if that applies to you.",
    productSlugs: [
      "dry-ginger-powder",
      "fennel-seeds",
      "green-cardamom",
    ],
    image: "/images/spice-whole.jpg",
    imageAlt:
      "Whole fennel, cardamom and dry ginger spices on a whitewashed wooden table",
    tone: "#F4DFC4",
  },
];

export const RITUAL_CATEGORIES: { label: string; value: RitualCategory | "all" }[] = [
  { label: "All rituals", value: "all" },
  { label: "Gut & digestion", value: "Gut & after-meal care" },
  { label: "Sleep & wind-down", value: "Sleep & wind-down" },
  { label: "Seasonal care", value: "Seasonal care" },
  { label: "Women's nourishment", value: "Women's everyday nourishment" },
  { label: "Period comfort", value: "Period-day comfort" },
];

export type BeyondCupRecipe = {
  title: string;
  ritualId: string;
  ritualName: string;
  teaser: string;
  time: string;
  serves: string;
  ingredients: string;
  note: string;
};

export const beyondCupRecipes: BeyondCupRecipe[] = [
  {
    title: "The one-minute sesame dressing",
    ritualId: "everyday-nourish",
    ritualName: "Everyday Nourish",
    teaser: "Nutty, creamy and made for your next bowl of roasted vegetables.",
    time: "1 minute",
    serves: "Makes 2 small servings",
    ingredients:
      "1 tbsp toasted, ground white sesame · 2 tbsp plain yoghurt · A pinch of roasted cumin powder · A splash of water to loosen",
    note: "Contains sesame and dairy. Use a suitable plain yoghurt alternative if needed.",
  },
  {
    title: "A little kesar. A lovely evening.",
    ritualId: "evening-unwind",
    ritualName: "Evening Unwind",
    teaser: "A fragrant saffron-cardamom milk recipe for the slowest hour of the day.",
    time: "10 minutes",
    serves: "Makes 1 cup",
    ingredients:
      "200 ml milk · 1 green cardamom pod, lightly crushed · A few saffron strands · Honey to taste",
    note: "A lightly spiced evening drink; it is not a sleep treatment.",
  },
  {
    title: "Roasted cumin chaas. Always a good idea.",
    ritualId: "after-meal-ease",
    ritualName: "After-Meal Ease",
    teaser: "A cool, familiar finish to lunch — whisked in under five minutes.",
    time: "5 minutes",
    serves: "Makes 1 glass",
    ingredients:
      "½ cup plain yoghurt · ½ cup chilled water · ¼ tsp roasted cumin powder · A pinch of black salt · Chopped mint",
    note: "Contains dairy. Choose ingredients that suit your dietary needs.",
  },
];

export type QuizQuestion = {
  id: string;
  question: string;
  options: { label: string; value: string; scores: Record<string, number> }[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "time",
    question: "When do you need a little care?",
    options: [
      {
        label: "Right after a meal",
        value: "after-meal",
        scores: { "after-meal-ease": 3, "everyday-nourish": 1 },
      },
      {
        label: "As the day winds down",
        value: "evening",
        scores: { "evening-unwind": 3, "golden-care": 1 },
      },
      {
        label: "When the seasons change",
        value: "seasonal",
        scores: { "golden-care": 3, "everyday-nourish": 1 },
      },
      {
        label: "On days I need extra comfort",
        value: "comfort",
        scores: { "comfort-days": 3, "golden-care": 1 },
      },
      {
        label: "With my everyday meals",
        value: "daily",
        scores: { "everyday-nourish": 3, "after-meal-ease": 1 },
      },
    ],
  },
  {
    id: "flavour",
    question: "Pick a flavour you reach for.",
    options: [
      {
        label: "Sweet, warm and creamy",
        value: "creamy",
        scores: { "golden-care": 2, "evening-unwind": 1, "comfort-days": 1 },
      },
      {
        label: "Cool, green and fragrant",
        value: "fragrant",
        scores: { "after-meal-ease": 2, "evening-unwind": 2 },
      },
      {
        label: "Zingy and gently spiced",
        value: "zingy",
        scores: { "comfort-days": 2, "after-meal-ease": 1 },
      },
      {
        label: "Nutty and toasted",
        value: "nutty",
        scores: { "everyday-nourish": 3 },
      },
    ],
  },
  {
    id: "mood",
    question: "How would you like to feel afterwards?",
    options: [
      {
        label: "Light and settled",
        value: "settled",
        scores: { "after-meal-ease": 2, "golden-care": 1 },
      },
      {
        label: "Calm and ready for bed",
        value: "calm",
        scores: { "evening-unwind": 3 },
      },
      {
        label: "Warm and grounded",
        value: "grounded",
        scores: { "comfort-days": 2, "golden-care": 2 },
      },
      {
        label: "Nourished and steady",
        value: "nourished",
        scores: { "everyday-nourish": 2, "golden-care": 1 },
      },
    ],
  },
];

export const ritualFaqs = [
  {
    question: "Are these spice blends or separate packs?",
    answer:
      "Most Rasvira Rituals are made from separate whole spices you measure and steep at home, so you can adjust the strength to your taste. Golden Care uses our ready-made Golden Haldi Blend, which is a six-spice mix.",
  },
  {
    question: "What's inside the Golden Haldi Blend?",
    answer:
      "Stone-ground turmeric, dry ginger, cinnamon, green cardamom, black pepper and nutmeg. Nothing else — no sugar, milk powder or artificial colour.",
  },
  {
    question: "Do these rituals improve sleep, digestion or immunity?",
    answer:
      "We make no medical claims. These are familiar kitchen preparations meant to bring a little warmth and comfort to your day. If you have a health condition, are pregnant or take medication, speak to your doctor before making changes to your diet.",
  },
  {
    question: "Can I use these spices on my skin?",
    answer:
      "No. Our blends are culinary products made to be drunk or eaten. Please don't apply them as face packs or pastes.",
  },
  {
    question: "Do I need to follow every ritual every day?",
    answer:
      "Not at all. Pick the one that fits the moment — a cup after lunch, a slow evening sip, or a spoon of sesame sprinkle over dinner. Small and steady beats strict and stressful.",
  },
];

export function getRitual(id: string): Ritual | undefined {
  return rituals.find((ritual) => ritual.id === id);
}
