export const SITE = {
  name: "Rasvira",
  tagline: "Essence of Indian Flavour",
  since: 1998,
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref:
    "https://wa.me/919876543210?text=Hello%20Rasvira%2C%20I%20have%20a%20question",
  email: "hello@rasvira.in",
  addressLines: ["14 Heritage Lane, Civil Lines", "Jaipur, Rajasthan 302006"],
  kitchenHours: "Daily · 11:00 AM – 11:00 PM",
  careHours: "Mon–Sat · 10:00 AM – 7:00 PM IST",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Civil+Lines+Jaipur+Rajasthan",
};

export type Review = {
  quote: string;
  name: string;
  meta: string;
  initials: string;
};

export const REVIEWS: Review[] = [
  {
    quote:
      "The dal makhani tasted like my nani's Sunday kitchen — slow, smoky and generous with ghee. I've ordered it three weekends in a row.",
    name: "Meera Kapoor",
    meta: "Verified diner · Gurugram",
    initials: "MK",
  },
  {
    quote:
      "Rasvira catered our haldi for 180 guests. The live chaat counter emptied in an hour, and the garam masala was the only thing anyone asked for the recipe of.",
    name: "Aditya & Sana",
    meta: "Wedding hosts · Jaipur",
    initials: "AS",
  },
  {
    quote:
      "The biryani arrived steaming, sealed on dum, with every grain separate. My family argued over the last spoonful — that's the best review I can give.",
    name: "Rohan Deshpande",
    meta: "Food writer · Pune",
    initials: "RD",
  },
  {
    quote:
      "As someone who cooks every day, I'm fussy about spice blends. Rasvira's garam masala is the first I've bought twice — fresh, aromatic and never dusty.",
    name: "Ananya Iyer",
    meta: "Home chef · Bengaluru",
    initials: "AI",
  },
  {
    quote:
      "I've tried a lot of garam masalas over the years. This is the first one that smells like it was ground this week — because it probably was.",
    name: "Kavya Menon",
    meta: "Home cook · Kochi",
    initials: "KM",
  },
  {
    quote:
      "The Shahi Biryani Masala turned my Sunday pot into a restaurant handi. My father asked which hotel I had ordered it from.",
    name: "Devika Rao",
    meta: "Biryani believer · Hyderabad",
    initials: "DR",
  },
  {
    quote:
      "Our weekly team lunch has become a Rasvira tradition. The paneer korma and laccha parathas vanish before the meeting even starts.",
    name: "Vikram Sethi",
    meta: "Office manager · Noida",
    initials: "VS",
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
    text: "Look for a maker, an address and a way to reach them. Ours: the Rasvira kitchen at 14 Heritage Lane, Civil Lines, Jaipur — come say hi.",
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
      "Cleaning, roasting, stone-grinding, quality checks and packing all happen under one roof at our kitchen in Civil Lines, Jaipur, Rajasthan.",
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
    email: "hello@rasvira.in",
    subject: "Order%20help",
    action: "Email the orders desk",
  },
  {
    id: "bulk",
    title: "Bulk & HORECA",
    text: "Restaurants, caterers, cloud kitchens and big-sack orders. Tell us your monthly volume and city for a quote.",
    email: "hello@rasvira.in",
    subject: "Bulk%20%26%20HORECA%20enquiry",
    action: "Email the bulk desk",
  },
  {
    id: "retail",
    title: "Retail & distribution",
    text: "Stock Rasvira on your shelves or distribute our spices in your city. Share your store name and location.",
    email: "hello@rasvira.in",
    subject: "Retail%20%26%20distribution",
    action: "Email the trade desk",
  },
  {
    id: "press",
    title: "Press & partnerships",
    text: "Interviews, collaborations and brand partnerships. We read every note and reply within two working days.",
    email: "hello@rasvira.in",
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
        name: "rasvira.in",
        meta: "Freshest stock · free delivery above ₹999",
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

export const COOK_TODAY = [
  {
    label: "Rajma",
    tagline: "Hearty & comforting",
    href: "/products/rajma",
    image: "/images/cat-curries.jpg",
    imageAlt: "A comforting bowl of rajma curry with naan",
  },
  {
    label: "Tandoori",
    tagline: "Smoky & charred",
    href: "/products/tandoori-marinade-mix",
    image: "/images/cat-tandoor.jpg",
    imageAlt: "Charred tandoori paneer tikka with peppers and onions",
  },
  {
    label: "Chaat",
    tagline: "Tangy & irresistible",
    href: "/products/chaat-masala",
    image: "/images/dish-samosa.jpg",
    imageAlt: "Crisp samosa chaat with yoghurt, sev and pomegranate",
  },
  {
    label: "Biryani",
    tagline: "Layered & celebratory",
    href: "/products/shahi-biryani-masala",
    image: "/images/dish-biryani.jpg",
    imageAlt: "A steaming bowl of dum biryani with saffron rice",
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
