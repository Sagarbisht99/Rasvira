export type SiteIdentity = {
  name: string;
  tagline: string;
  since: number;
  phoneDisplay: string;
  phoneHref: string;
  phoneDisplaySecondary?: string;
  phoneHrefSecondary?: string;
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
  tagline: "Real Taste of Indian Food",
  since: 1998,
  phoneDisplay: "+91-8850269277",
  phoneHref: "tel:+918850269277",
  phoneDisplaySecondary: "099307 30195",
  phoneHrefSecondary: "tel:+919930730195",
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
    role: "Founder & Managing Partner (Sales, Business Growth & Operations)",
    email: "Jkj261177@gmail.com",
    phoneDisplay: "+91-9004302047",
    phoneHref: "tel:+919004302047",
    initials: "JJ",
    note: "Leads sales, business growth, and daily operations at Rasvira Foods. Focused on building strong partnerships with shops, restaurants, and distributors while ensuring fair pricing, smooth coordination, and on-time delivery for every order.",
  },
  {
    name: "Crasey Maria Creado",
    role: "Co-founder & Partner (Procurement, Quality & Accounts)",
    email: "Cramado68@gmail.com",
    phoneDisplay: "+91-9029301996",
    phoneHref: "tel:+919029301996",
    initials: "CC",
    note: "Handles spice sourcing, vendor partnerships, quality checks, and accounts at Rasvira Foods. Works closely with suppliers and our Mumbai kitchen team to keep every batch clean, fresh, and cost-effective from kitchen to dispatch.",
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
  id?: string;
  quote: string;
  name: string;
  meta: string;
  image: string;
  imageAlt?: string;
  order?: number;
};

export const REVIEWS: Review[] = [
  {
    quote:
      "We have been buying Rasvira garam masala for three years. The taste is always the same, and our shops never run out because delivery comes on time.",
    name: "Rajesh Sharma",
    meta: "Kirana distributor · Mumbai",
    image: "/images/testimonials/wholesale-buyer-1.jpg",
  },
  {
    quote:
      "My dal makhani and paneer curries taste the same every day. My chef does not have to change anything — the masala is always fresh and well balanced.",
    name: "Amit Verma",
    meta: "Restaurant owner · Gurugram",
    image: "/images/testimonials/wholesale-buyer-2.jpg",
  },
  {
    quote:
      "I started with one small trial pack. Now I order 25 kg every month because customers come back asking for the same masala.",
    name: "Suresh Yadav",
    meta: "Kirana store owner · Noida",
    image: "/images/testimonials/wholesale-buyer-3.jpg",
  },
  {
    quote:
      "For wedding catering, we need the exact quantity and the same taste every time. Rasvira has never missed a delivery or changed the taste.",
    name: "Mahesh Patel",
    meta: "Caterer · Ahmedabad",
    image: "/images/testimonials/wholesale-buyer-4.jpg",
  },
  {
    quote:
      "The ready-to-cook gravies save my team hours. Our paneer korma tastes the same at both outlets, and the bulk price keeps our margin good.",
    name: "Imran Qureshi",
    meta: "Cloud kitchen owner · Pune",
    image: "/images/testimonials/wholesale-buyer-5.jpg",
  },
  {
    quote:
      "I supply to 80+ stores. Rasvira gives me clear rates, proper GST invoices and stock that sells fast. That is all a distributor needs.",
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
  { value: "25+", label: "years in the kitchen", note: "Serving Mumbai since 1998" },
  { value: "40+", label: "spices, mixes and daily items", note: "Ground and packed in small batches" },
  { value: "12k+", label: "happy households", note: "Across 140+ Indian cities" },
  { value: "300+", label: "celebrations catered", note: "Weddings, poojas and big family meals" },
];

export const JOURNEY = [
  {
    year: "1998",
    title: "A small kitchen opens.",
    text: "Nani Rasvira starts her first stone chakki on Heritage Lane, Mumbai. The day's menu is one handwritten page, and the first plate leaves the kitchen at eight in the morning.",
  },
  {
    year: "2003",
    title: "The dining room fills up.",
    text: "Word of mouth brings long lines for her thalis. The family takes over the shop next door, adds tables and starts serving the full menu from early morning to late night.",
  },
  {
    year: "2012",
    title: "The spice counter.",
    text: "Guests keep asking to take her masalas home. We start hand-packing small batches of garam masala and chai masala at the front counter.",
  },
  {
    year: "2018",
    title: "A proper grinding room.",
    text: "A separate cool chakki room and a small tasting table join the kitchen. Every batch is now ground, rested and checked in one place.",
  },
  {
    year: "2022",
    title: "Five-minute gravies.",
    text: "Our chefs turn our popular dishes — butter chicken, shahi korma, dal makhani — into ready-to-cook mixes for busy weekdays.",
  },
  {
    year: "2024",
    title: "The shelf goes online.",
    text: "Rasvira packs start going from Mumbai to kitchens all over India, with the same small-batch care in every box.",
  },
  {
    year: "Today",
    title: "Next stop, your kitchen.",
    text: "Whole spices, stone-ground masalas, old family blends, ready mixes and daily kitchen items — still ground slowly, still tasted by a Rasvira before it is sealed.",
  },
];

export const ABOUT_PROCESS = [
  {
    number: "01",
    title: "Buying good spices",
    text: "We buy whole spices in season from farms and markets we know — cumin from Unjha, cardamom from Idukki, chillies from Kashmir, turmeric from Salem — and bring them to our kitchen in Mumbai.",
  },
  {
    number: "02",
    title: "Hand sorting and gentle cleaning",
    text: "Every batch is spread on trays and sorted by hand before cleaning and grading. It is slow work, but this is the only way to make sure everything that goes to the grinder is clean and of the same quality.",
  },
  {
    number: "03",
    title: "Roasting each spice slowly",
    text: "No two spices need the same heat. We roast each spice separately in small iron kadhais and stop as soon as the smell turns sweet and nutty, never bitter.",
  },
  {
    number: "04",
    title: "Grinding on a cool stone chakki",
    text: "Our stone chakki turns slowly so the spices do not get hot. Keeping it cool keeps the natural oils — the part that carries the smell and taste — right in the spice.",
  },
  {
    number: "05",
    title: "Taste, check, pack",
    text: "Each batch is tasted against Nani's old recipe book and checked for moisture and purity. Only then is it packed into ziplock pouches marked with its batch code and best-before date.",
  },
];

export const TRANSPARENCY_CARDS = [
  {
    title: "What's in it?",
    text: "Turn the pack over and read the ingredients. Even a simple spice deserves a second look — ours usually lists just one, and our mixes list every spice by name.",
  },
  {
    title: "Who's behind it?",
    text: "Look for who made it, an address and a way to contact them. Ours is the Rasvira kitchen at CTS No 149, House No 2, Dhariwali Village, Madh, Mumbai — come and say hello.",
  },
  {
    title: "What can I check?",
    text: "The batch code, the best-before date, and where each spice came from and how it was made. If anything on the pack raises a question, ask us and we will send you the answer.",
  },
];

export const TEAM = [
  {
    name: "Nani Rasvira",
    role: "Founder · Keeper of the recipe book",
    note: "Wrote the 13-spice garam masala in the margins of a school notebook, and still tastes every batch.",
    initials: "NR",
  },
  {
    name: "Arjun Rasvira",
    role: "Co-founder · Head of kitchen",
    note: "Runs the dining room and the grinding room with one rule: if it is not good enough for the family table, it does not leave the kitchen.",
    initials: "AR",
  },
  {
    name: "Meera Rasvira",
    role: "Co-founder · Spice room",
    note: "Buys whole spices directly from farmers and writes the roasting records by hand.",
    initials: "MR",
  },
  {
    name: "Chef Kabir Nair",
    role: "Executive chef",
    note: "Turns old family recipes into the menus we serve, and into the five-minute mixes on your shelf.",
    initials: "KN",
  },
  {
    name: "Suhani Bhatt",
    role: "Head of quality",
    note: "Tastes every batch, tracks every batch code, and sends back anything that does not smell good enough.",
    initials: "SB",
  },
  {
    name: "Rakesh Sharma",
    role: "Head of packing",
    note: "Makes sure your pack is sealed fresh, labelled honestly and reaches you without damage.",
    initials: "RS",
  },
];

export const ABOUT_FAQS = [
  {
    question: "What does Rasvira mean?",
    answer:
      "Ras means the first taste or juice of a dish — its flavour. Vira means hero or giver. Put together, Rasvira is the one who brings that real taste to the table.",
  },
  {
    question: "Where are Rasvira spices made?",
    answer:
      "Cleaning, roasting, stone-grinding, quality checks and packing all happen in one place — our kitchen in Madh, Mumbai.",
  },
  {
    question: "Do you make more than spices?",
    answer:
      "Yes. Along with whole spices, stone-ground masalas and our own special mixes, we make five-minute gravies, one-minute marinades, seasonings and daily kitchen items — and we still serve and cater from our Mumbai kitchen.",
  },
  {
    question: "Can I visit the kitchen?",
    answer:
      "We love showing people the chakki room. Visits are by appointment so we can make sure someone is free to show you around. Send us a message on the contact page and we will find a time.",
  },
];

/* ------------------------------ Contact page ------------------------------ */

export const CONTACT_TOPICS = [
  "Orders & returns",
  "Bulk & restaurant orders",
  "Retail & distribution",
  "Press & partnerships",
  "Just saying hello",
];

export const CONTACT_DESKS = [
  {
    id: "orders",
    title: "Orders & returns",
    text: "Late, missing, leaking, or wrong item? Send your order number and a photo of the pack and we will fix it.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Order%20help",
    action: "Email the orders team",
  },
  {
    id: "bulk",
    title: "Bulk & restaurant supply",
    text: "Restaurants, caterers, cloud kitchens and big bag orders. Tell us how much you need each month and your city, and we will send a price.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Bulk%20%26%20restaurant%20enquiry",
    action: "Email the bulk team",
  },
  {
    id: "retail",
    title: "Retail & distribution",
    text: "Keep Rasvira on your shop shelves or supply our spices in your city. Share your shop name and location.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Retail%20%26%20distribution",
    action: "Email the sales team",
  },
  {
    id: "press",
    title: "Press & partnerships",
    text: "Interviews, joint work and brand partnerships. We read every message and reply within two working days.",
    email: "condimentalfoodsllp@gmail.com",
    subject: "Press%20%26%20partnerships",
    action: "Email the partnership team",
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
    heading: "On quick delivery apps",
    description:
      "Search for Rasvira on your favourite delivery app and look for the orange and dark green packs.",
    items: [
      {
        name: "Blinkit",
        meta: "Fast delivery · select cities",
        href: "https://blinkit.com/s/?q=rasvira",
        badge: "BL",
      },
      {
        name: "Zepto",
        meta: "Fast delivery · select cities",
        href: "https://www.zeptonow.com/search?query=rasvira",
        badge: "ZP",
      },
      {
        name: "Swiggy Instamart",
        meta: "Fast delivery · select cities",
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
      "Order directly from us for the freshest masala, or find all our products on online shopping sites.",
    items: [
      {
        name: "rasviramasale.in",
        meta: "Wholesale stock · Ask for bulk prices",
        href: "/collections/shop-all",
        badge: "RV",
      },
      {
        name: "Amazon",
        meta: "Online store · delivery all over India",
        href: "https://www.amazon.in/s?k=rasvira+spices",
        badge: "AM",
      },
      {
        name: "Flipkart",
        meta: "Online store · delivery all over India",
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
      "Ask for Rasvira at your local kirana or buy from these big stores.",
    items: [
      {
        name: "DMart",
        meta: "Big store",
        href: "https://www.dmart.in/search?searchTerm=rasvira",
        badge: "DM",
      },
      {
        name: "Reliance Smart",
        meta: "Big store",
        href: "https://www.jiomart.com/search/rasvira",
        badge: "RS",
      },
      {
        name: "Nature's Basket",
        meta: "Speciality grocery store",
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
      "You will get a tracking link by SMS and email as soon as your parcel is sent. If it has not moved in 48 hours, message us with your order number on WhatsApp or through the form above and we will follow it up for you.",
  },
  {
    question: "My pack arrived damaged or leaking. What now?",
    answer:
      "Send a photo of the pack and the outer box, along with your order number, on WhatsApp or through the form. We will arrange a replacement on priority. You do not need to send the damaged pack back unless we ask.",
  },
  {
    question: "Do you offer bulk or restaurant pricing?",
    answer:
      "Yes. Choose Bulk & restaurant orders in the form above or email the bulk team with how much you need each month and your city, and we will send a price within one working day.",
  },
  {
    question: "What is the batch code for?",
    answer:
      "It is printed on the back of every pack. Share it with us and we can find the exact batch, its grinding date and its quality check report.",
  },
  {
    question: "Can I visit the kitchen?",
    answer:
      "Visits can be arranged on request. Message us on WhatsApp with a date you prefer and how many people are coming, and we will confirm a time when the grinding room is free.",
  },
  {
    question: "How do I stock Rasvira in my store?",
    answer:
      "Email the retail and distribution team or choose that topic in the form with your store name and city. Our team will reply with the next steps and a sample box.",
  },
];

/* -------------------------------- Home page ------------------------------- */

export const HOME_FAQS = [
  {
    question: "What is the minimum bulk order?",
    answer:
      "We start with a small trial order so you can check the quality first. Regular wholesale supply usually starts at 10 kg per order, and you can mix different products in the same order.",
  },
  {
    question: "How do I get wholesale prices?",
    answer:
      "Bulk prices depend on the product, pack size and how much you need each month. Share what you need, your city and your business type on the contact page, and our bulk team will send a price list within one working day.",
  },
  {
    question: "Who do you supply?",
    answer:
      "We supply kirana stores, restaurants, cloud kitchens, caterers and distributors across India. We also pack custom sizes for regular bulk buyers.",
  },
  {
    question: "How fresh is the stock you send?",
    answer:
      "We grind in small batches through the week and send fresh stock, not old goods from a warehouse. Every pack has its batch code, grinding week and best-before date.",
  },
  {
    question: "Do you give a GST invoice and arrange delivery?",
    answer:
      "Yes. Every wholesale order comes with a proper GST invoice. We send orders from Mumbai within 1–2 working days, and delivery charges are based on the order weight and your city.",
  },
  {
    question: "Can I get custom pack sizes or my own label?",
    answer:
      "For regular monthly buyers, we can discuss custom pack sizes and packing under your own label. Tell us the quantity and your label details on the contact page and we will confirm what we can do.",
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
    tags: ["Paneer", "Peas", "Everyday curry"],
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
    tags: ["Rich gravy", "Paneer special"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fshahi-paneer.png&w=256&q=75",
    imageAlt: "Shahi Paneer",
  },
  {
    title: "Aloo Gobhi",
    tags: ["Aloo", "Gobhi", "Home style"],
    href: "/collections/shop-all",
    image: "https://negicaterer.in/_next/image?url=%2Fimages%2Faloo-gobi.png&w=256&q=75",
    imageAlt: "Aloo Gobhi",
  },
  {
    title: "Jeera Rice",
    tags: ["Cumin flavour", "Light and tasty"],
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
    myth: "Restaurant biryani is good only because of a secret recipe.",
    truthTitle: "The recipe is not the main difference.",
    truth:
      "How you cook and how fresh the spices are decide most of the taste. Well-aged rice, slow dum cooking and fresh masala will taste better than any secret ingredient list.",
    href: "/journal/dum-biryani-at-home",
    linkLabel: "Read the biryani article",
  },
  {
    myth: "Garam masala can go into the pan right at the start.",
    truthTitle: "Heat takes away the fresh smell.",
    truth:
      "Garam masala is a finishing spice. Add most of it early if you like, but stir in a small fresh pinch at the end — that is where the cardamom and clove taste really comes through.",
    href: "/journal/seven-spice-mistakes",
    linkLabel: "Read the seven mistakes",
  },
  {
    myth: "More chilli means more taste.",
    truthTitle: "Colour and taste are two different things.",
    truth:
      "Kashmiri chilli gives a bright red colour and a mild, fruity taste. Add a smaller amount of a hotter chilli when you want heat, and both will taste better.",
    href: "/journal/kashmiri-chilli-powder-guide",
    linkLabel: "Read the chilli guide",
  },
];
