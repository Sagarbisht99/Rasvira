export type SiteIdentity = {
  name: string;
  tagline: string;
  since: number;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  email: string;
  enquiryEmail: string;
  addressLines: string[];
  kitchenHours: string;
  careHours: string;
  mapsHref: string;
};

export const SITE: SiteIdentity = {
  name: "Rasvira",
  tagline: "Essence of Indian Flavour",
  since: 1998,
  phoneDisplay: "+91-8850269277",
  phoneHref: "tel:+918850269277",
  whatsappHref:
    "https://wa.me/918850269277?text=Hello%20Rasvira%2C%20I%20have%20a%20question",
  email: "condimentalfoodsllp@gmail.com",
  enquiryEmail: "condimentalfoodsllp@gmail.com",
  addressLines: [
    "CTS No 149, House No 2, Dhariwali Village, Madh",
    "Mumbai, Maharashtra 400061",
  ],
  kitchenHours: "Daily · 11:00 AM – 11:00 PM",
  careHours: "Mon–Sat · 10:00 AM – 7:00 PM IST",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=CTS%20No%20149%2C%20House%20No%202%2C%20Dhariwali%20Village%2C%20Madh%2C%20Mumbai%2C%20Maharashtra%2C%20140061",
};

export type Founder = {
  name: string;
  role: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  initials: string;
  note: string;
};

export const SUPPORT_EMAIL = "Supportfilinghub02@gmail.com";
export const SMTP_ACCOUNT_EMAIL = "sagarbisht409@gmail.com";

export const FOUNDERS: Founder[] = [
  {
    name: "Joyi Kitty Joseph",
    role: "Partner",
    email: "Jkj261177@gmail.com",
    phoneDisplay: "+91-9004302047",
    phoneHref: "tel:+919004302047",
    initials: "JJ",
    note: "Partner at Rasvira Foods.",
  },
  {
    name: "Crasey Maria Creado",
    role: "Partner",
    email: "Cramado68@gmail.com",
    phoneDisplay: "+91-9029301996",
    phoneHref: "tel:+919029301996",
    initials: "CC",
    note: "Partner at Rasvira Foods.",
  },
];

export function getContactEmails(primaryEmail: string = SITE.email): string[] {
  return Array.from(
    new Set(
      [
        primaryEmail,
        SUPPORT_EMAIL,
        ...FOUNDERS.map((founder) => founder.email),
        SMTP_ACCOUNT_EMAIL,
      ]
        .map((email) => email.trim())
        .filter(Boolean),
    ),
  );
}

export type Review = {
  quote: string;
  name: string;
  meta: string;
  image: string;
};

export const REVIEWS: Review[] = [
  {
    quote:
      "We have been buying Rasvira garam masala for three years. The taste never changes, and our shops never run out because delivery comes on time.",
    name: "Rajesh Sharma",
    meta: "Kirana distributor · Jaipur",
    image: "/images/testimonials/wholesale-buyer-1.jpg",
  },
  {
    quote:
      "My dal makhani and paneer curries taste the same every day. My chef doesn't have to adjust anything — the masala is always fresh and balanced.",
    name: "Amit Verma",
    meta: "Restaurant owner · Gurugram",
    image: "/images/testimonials/wholesale-buyer-2.jpg",
  },
  {
    quote:
      "I started with one trial pack. Now I order 25 kg every month because customers come back asking for the same masala.",
    name: "Suresh Yadav",
    meta: "Kirana store owner · Noida",
    image: "/images/testimonials/wholesale-buyer-3.jpg",
  },
  {
    quote:
      "For wedding catering, we need exact quantity and the same taste every time. Rasvira has never missed a delivery or changed the flavour.",
    name: "Mahesh Patel",
    meta: "Caterer · Ahmedabad",
    image: "/images/testimonials/wholesale-buyer-4.jpg",
  },
  {
    quote:
      "The ready-to-cook gravies save my team hours. Our paneer korma tastes the same at both outlets, and the bulk price keeps my margin healthy.",
    name: "Imran Qureshi",
    meta: "Cloud kitchen owner · Pune",
    image: "/images/testimonials/wholesale-buyer-5.jpg",
  },
  {
    quote:
      "I supply 80+ stores. Rasvira gives me clear rates, proper GST invoices and stock that moves fast. That is all a distributor needs.",
    name: "Vikram Singh",
    meta: "Distributor · Chandigarh",
    image: "/images/testimonials/wholesale-buyer-6.jpg",
  },
  {
    quote:
      "The team understands bulk orders. One WhatsApp message and my monthly stock is confirmed. Simple, fast and reliable.",
    name: "Deepak Kumar",
    meta: "Wholesale buyer · Lucknow",
    image: "/images/testimonials/wholesale-buyer-7.jpg",
  },
];

/* ------------------------------- About page ------------------------------- */

export const ABOUT_STATS = [
  { value: "25+", label: "years in the kitchen", note: "Serving Jaipur since 1998" },
  { value: "40+", label: "spices, blends & staples", note: "Ground and packed in small batches" },
  { value: "12k+", label: "happy households", note: "Across 140+ Indian cities" },
  { value: "300+", label: "celebrations catered", note: "Weddings, poojas and big Sundays" },
];

export const JOURNEY = [
  {
    year: "1998",
    title: "A corner kitchen opens.",
    text: "Nani Rasvira lights her first stone chakki on Heritage Lane, Jaipur. The day's menu is one handwritten page, and the first plate leaves the kitchen at eight in the morning.",
  },
  {
    year: "2003",
    title: "The dining room fills.",
    text: "Word of mouth brings queues for her thalis. The family takes over the shop next door, adds tables and starts serving the full menu from dawn to late.",
  },
  {
    year: "2012",
    title: "The spice counter.",
    text: "Guests keep asking to take her masalas home. We begin hand-packing small batches of garam masala and chai masala at the front counter.",
  },
  {
    year: "2018",
    title: "A proper grinding room.",
    text: "A dedicated low-temperature chakki room and a small tasting bench join the kitchen. Every batch is now ground, rested and checked under one roof.",
  },
  {
    year: "2022",
    title: "Five-minute gravies.",
    text: "Our chefs turn dining-room favourites — butter chicken, shahi korma, dal makhani — into ready-to-cook mixes for busy weeknights.",
  },
  {
    year: "2024",
    title: "The rack goes online.",
    text: "Rasvira packs begin travelling from Jaipur to kitchens across India, with the same small-batch care in every box.",
  },
  {
    year: "Today",
    title: "Next stop, your kitchen.",
    text: "Whole spices, stone-ground masalas, heirloom blends, ready mixes and pantry staples — still ground slowly, still tasted by a Rasvira before it is sealed.",
  },
];

export const ABOUT_PROCESS = [
  {
    number: "01",
    title: "Careful sourcing",
    text: "We buy whole spices in season from growing regions we know — cumin from Unjha, cardamom from Idukki, chillies from Kashmir, turmeric from Salem — and bring them to our Jaipur kitchen.",
  },
  {
    number: "02",
    title: "Hand sorting, gentle cleaning",
    text: "Every lot is spread on trays and sorted by hand before it is cleaned and graded. It is slow work, but it is the only way to be sure what reaches the grinder is clean and consistent.",
  },
  {
    number: "03",
    title: "Separate slow roasting",
    text: "No two spices like the same heat. We roast each ingredient separately in small iron kadhais, stopping the moment the aroma turns sweet and nutty, never bitter.",
  },
  {
    number: "04",
    title: "Cool stone grinding",
    text: "Our stone chakki turns slowly so the spices never heat up. Low temperature keeps the essential oils — the part that actually carries aroma and flavour — right where you need them.",
  },
  {
    number: "05",
    title: "Taste, test, seal",
    text: "Each batch is tasted against Nani's ledger and checked for moisture and purity. Only then is it packed into resealable pouches marked with its batch code and best-before date.",
  },
];

export const TRANSPARENCY_CARDS = [
  {
    title: "What's in it?",
    text: "Flip the pack and read the ingredients. A familiar spice still deserves a second look — ours usually lists just one, and our blends list every spice by name.",
  },
  {
    title: "Who's behind it?",
    text: "Look for a maker, an address and a way to reach them. Ours: the Rasvira kitchen at CTS No 149, House No 2, Dhariwali Village, Madh, Mumbai, Jaipur — come say hi.",
  },
  {
    title: "What can I check?",
    text: "Batch code, best-before date and how each spice was sourced and processed. If a claim leaves you with a question, ask us and we'll send the answer.",
  },
];

export const TEAM = [
  {
    name: "Nani Rasvira",
    role: "Founder · Keeper of the ledger",
    note: "Wrote the 13-spice garam masala in the margins of a school notebook and still judges every batch.",
    initials: "NR",
  },
  {
    name: "Arjun Rasvira",
    role: "Co-founder · Head of kitchen",
    note: "Runs the dining room and the grinding room with the same rule: if it isn't good enough for the family table, it doesn't leave.",
    initials: "AR",
  },
  {
    name: "Meera Rasvira",
    role: "Co-founder · Spice room",
    note: "Sources whole spices directly from growers and keeps the roasting logs by hand.",
    initials: "MR",
  },
  {
    name: "Chef Kabir Nair",
    role: "Executive chef",
    note: "Turns heirloom recipes into the menus we serve, and into the five-minute mixes on your shelf.",
    initials: "KN",
  },
  {
    name: "Suhani Bhatt",
    role: "Head of quality",
    note: "Tastes every batch, tracks every batch code, and sends back anything that isn't fragrant enough.",
    initials: "SB",
  },
  {
    name: "Rakesh Sharma",
    role: "Head of packing",
    note: "Makes sure your pack is sealed fresh, labelled honestly and reaches you in one piece.",
    initials: "RS",
  },
];

export const ABOUT_FAQS = [
  {
    question: "What does Rasvira mean?",
    answer:
      "Ras is the essence or first note of a dish — its flavour and juice. Vira means hero or bringer. Put together, Rasvira is the one who brings the essence of flavour to the table.",
  },
  {
    question: "Where are Rasvira spices made?",
    answer:
      "Cleaning, roasting, stone-grinding, quality checks and packing all happen under one roof at our kitchen in Madh, Mumbai.",
  },
  {
    question: "Do you make more than spices?",
    answer:
      "Yes. Alongside whole spices, stone-ground masalas and signature blends, we make five-minute gravies, one-minute marinades, seasonings, pantry staples — and we still serve and cater from our Jaipur kitchen.",
  },
  {
    question: "Can I visit the kitchen?",
    answer:
      "We love showing people the chakki room. Visits are by appointment so we can make sure someone is free to walk you through. Send us a message on the contact page and we'll find a time.",
  },
];

/* ------------------------------ Contact page ------------------------------ */

export const CONTACT_TOPICS = [
  "Orders & returns",
  "Bulk & HORECA",
  "Retail & distribution",
  "Press & partnerships",
  "Just saying hello",
];

export const CONTACT_DESKS = [
  {
    id: "orders",
    title: "Orders & returns",
    text: "Late, missing, leaking, or not what you ordered. Send your order number and a photo of the pack and we'll sort it.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Order%20help",
    action: "Email the orders desk",
  },
  {
    id: "bulk",
    title: "Bulk & HORECA",
    text: "Restaurants, caterers, cloud kitchens and big-sack orders. Tell us your monthly volume and city for a quote.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Bulk%20%26%20HORECA%20enquiry",
    action: "Email the bulk desk",
  },
  {
    id: "retail",
    title: "Retail & distribution",
    text: "Stock Rasvira on your shelves or distribute our spices in your city. Share your store name and location.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Retail%20%26%20distribution",
    action: "Email the trade desk",
  },
  {
    id: "press",
    title: "Press & partnerships",
    text: "Interviews, collaborations and brand partnerships. We read every note and reply within two working days.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Press%20%26%20partnerships",
    action: "Email the partnerships desk",
  },
];

export type StockistGroup = {
  id: string;
  label: string;
  heading: string;
  description: string;
  items: { name: string; meta: string; href: string; badge: string }[];
};

export const STOCKIST_GROUPS: StockistGroup[] = [
  {
    id: "quick",
    label: "In 10 minutes",
    heading: "On quick commerce",
    description:
      "Search for Rasvira on your favourite delivery app and look for the saffron-and-forest packs.",
    items: [
      {
        name: "Blinkit",
        meta: "Quick delivery · select cities",
        href: "https://blinkit.com/s/?q=rasvira",
        badge: "BL",
      },
      {
        name: "Zepto",
        meta: "Quick delivery · select cities",
        href: "https://www.zeptonow.com/search?query=rasvira",
        badge: "ZP",
      },
      {
        name: "Swiggy Instamart",
        meta: "Quick delivery · select cities",
        href: "https://www.swiggy.com/instamart/search?query=rasvira",
        badge: "IM",
      },
      {
        name: "BigBasket Now",
        meta: "Express delivery",
        href: "https://www.bigbasket.com/ps/?q=rasvira",
        badge: "BB",
      },
    ],
  },
  {
    id: "online",
    label: "Online",
    heading: "Delivered from our kitchen",
    description:
      "Order directly from us for the freshest grind, or find our full range on online marketplaces.",
    items: [
      {
        name: "rasviramasale.in",
        meta: "Wholesale stock · Bulk rates on enquiry",
        href: "/collections/shop-all",
        badge: "RV",
      },
      {
        name: "Amazon",
        meta: "Marketplace · pan-India delivery",
        href: "https://www.amazon.in/s?k=rasvira+spices",
        badge: "AM",
      },
      {
        name: "Flipkart",
        meta: "Marketplace · pan-India delivery",
        href: "https://www.flipkart.com/search?q=rasvira",
        badge: "FK",
      },
      {
        name: "BigBasket",
        meta: "Scheduled delivery",
        href: "https://www.bigbasket.com/ps/?q=rasvira",
        badge: "BB",
      },
    ],
  },
  {
    id: "stores",
    label: "In stores",
    heading: "On shelves near you",
    description:
      "Ask for Rasvira at your neighbourhood kirana or pick us up at these modern trade stores.",
    items: [
      {
        name: "DMart",
        meta: "Modern trade",
        href: "https://www.dmart.in/search?searchTerm=rasvira",
        badge: "DM",
      },
      {
        name: "Reliance Smart",
        meta: "Modern trade",
        href: "https://www.jiomart.com/search/rasvira",
        badge: "RS",
      },
      {
        name: "Nature's Basket",
        meta: "Gourmet grocery",
        href: "https://www.naturesbasket.co.in/",
        badge: "NB",
      },
      {
        name: "Local kiranas",
        meta: "2,000+ stores across Rajasthan & Delhi NCR",
        href: "/contact#write",
        badge: "LK",
      },
    ],
  },
];

export const CONTACT_FAQS = [
  {
    question: "Where is my order?",
    answer:
      "Your tracking link arrives by SMS and email as soon as your parcel ships. If it hasn't moved in 48 hours, write to us with your order number on WhatsApp or through the form above and we'll chase it for you.",
  },
  {
    question: "My pack arrived damaged or leaking. What now?",
    answer:
      "Send a photo of the pack and the outer box along with your order number on WhatsApp or through the form. We'll arrange a replacement on priority — no need to courier the damaged pack back unless we ask.",
  },
  {
    question: "Do you offer bulk or HORECA pricing?",
    answer:
      "Yes. Choose Bulk & HORECA in the form above or email the bulk desk with your monthly volume and city, and we'll send a quote within one working day.",
  },
  {
    question: "What is the batch code for?",
    answer:
      "It is printed on the back of every pack. Share it with us and we can trace the exact batch, its grinding date and its quality check report.",
  },
  {
    question: "Can I visit the kitchen?",
    answer:
      "Visits are arranged on request. Message us on WhatsApp with a preferred date and group size and we'll confirm a slot when the grinding room has space.",
  },
  {
    question: "How do I stock Rasvira in my store?",
    answer:
      "Email the retail & distribution desk or pick that topic in the form with your store name and city. Our team will get back with next steps and a sample box.",
  },
];

/* -------------------------------- Home page ------------------------------- */

export const HOME_FAQS = [
  {
    question: "What is the minimum bulk order?",
    answer:
      "We start with a small trial order so you can check quality first. Regular wholesale supply usually starts at 10 kg per order, and you can mix different products in the same order.",
  },
  {
    question: "How do I get wholesale prices?",
    answer:
      "Bulk rates depend on the product, pack size and your monthly volume. Share your requirement, city and business type on the contact page, and our bulk desk will send a price list within one working day.",
  },
  {
    question: "Who do you supply?",
    answer:
      "We supply kirana stores, restaurants, cloud kitchens, caterers and distributors across India. We also pack custom sizes for regular bulk buyers.",
  },
  {
    question: "How fresh is the stock you send?",
    answer:
      "We grind in small lots through the week and dispatch fresh stock, not old goods from a warehouse. Every pack carries its batch code, grinding week and best-before date.",
  },
  {
    question: "Do you give a GST invoice and arrange delivery?",
    answer:
      "Yes. Every wholesale order comes with a proper GST invoice. We dispatch from Jaipur within 1–2 working days, and freight is calculated on order weight and your city.",
  },
  {
    question: "Can I get custom pack sizes or my own label?",
    answer:
      "For regular monthly buyers, we can discuss custom pack sizes and private-label packing. Tell us your quantity and label requirement on the contact page and we will confirm what is possible.",
  },
];

export type DinnerPick = {
  title: string;
  tags: string[];
  href: string;
  image: string;
  imageAlt: string;
};

export const COOK_TODAY: DinnerPick[] = [
  {
    title: "Dal Makhni",
    tags: ["Rich", "Creamy", "Slow cooked"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fcurry.jpg&w=256&q=75",
    imageAlt: "Dal Makhni",
  },
  {
    title: "Matar Paneer",
    tags: ["Paneer", "Peas", "Classic curry"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fmatar-paneer.png&w=256&q=75",
    imageAlt: "Matar Paneer",
  },
  {
    title: "Mix Veg",
    tags: ["Seasonal vegetables", "Everyday favourite"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fmix-veg.png&w=256&q=75",
    imageAlt: "Mix Veg",
  },
  {
    title: "Shahi Paneer",
    tags: ["Royal gravy", "Paneer special"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fshahi-paneer.png&w=256&q=75",
    imageAlt: "Shahi Paneer",
  },
  {
    title: "Aloo Gobhi",
    tags: ["Aloo", "Gobhi", "Homestyle"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Faloo-gobi.png&w=256&q=75",
    imageAlt: "Aloo Gobhi",
  },
  {
    title: "Jeera Rice",
    tags: ["Fragrant", "Cumin tempered"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fjeera-rice.png&w=256&q=75",
    imageAlt: "Jeera Rice",
  },
  {
    title: "Boondi Raita",
    tags: ["Cool", "Yoghurt", "Side dish"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fboondi-raita.png&w=256&q=75",
    imageAlt: "Boondi Raita",
  },
];

export const MYTH_BUSTERS = [
  {
    myth: "Restaurant biryani just has a secret recipe.",
    truthTitle: "The recipe is rarely the gap.",
    truth:
      "Method and spice freshness decide most of what you taste. A well-aged rice, a patient dum and freshly ground masala will out-cook any secret ingredient list.",
    href: "/journal/dum-biryani-at-home",
    linkLabel: "Read the biryani piece",
  },
  {
    myth: "Garam masala can go into the pan right at the start.",
    truthTitle: "Heat steals the top notes.",
    truth:
      "Garam masala is a finishing spice. Add most of it early if you like, but stir in a fresh pinch at the end — that is where the cardamom and clove actually live.",
    href: "/journal/seven-spice-mistakes",
    linkLabel: "Read the seven mistakes",
  },
  {
    myth: "More chilli means more flavour.",
    truthTitle: "Colour and flavour are different jobs.",
    truth:
      "Kashmiri chilli gives you a ruby glow and gentle fruitiness. Pair it with a smaller amount of a hotter chilli when you want heat, and both will taste better.",
    href: "/journal/kashmiri-chilli-powder-guide",
    linkLabel: "Read the chilli guide",
  },
];
