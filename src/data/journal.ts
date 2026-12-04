export interface Article {
  slug: string;
  title: string;
  dek: string;
  category: string;
  readTime: string;
  date: string;
  tone: string;
  body: { heading?: string; text: string }[];
  related: string[]; // product slugs
}

export const articles: Article[] = [
  {
    slug: "humidity-routine",
    title: "A routine for ninety-percent humidity",
    dek: "Why skin can feel oily and dehydrated at once in monsoon, and how to layer light textures.",
    category: "Routines",
    readTime: "5 min",
    date: "2026-07-14",
    tone: "#cfdcd6",
    body: [
      { text: "In monsoon, humidity sits above 85% for weeks. Skin produces more sebum, sweat lingers, and heavy creams that felt essential in winter start to feel suffocating. Many people respond by stripping everything back, but skin can be oily on the surface and still short of water underneath." },
      { heading: "Swap weight for layers", text: "Rather than one rich cream, use two or three thin, watery layers. A hydrating essence, a niacinamide serum and a gel moisturiser give skin plenty of water without the occlusive film that traps heat." },
      { heading: "Cleanse once, gently", text: "Twice-daily foaming cleansers can push skin into overproducing oil. A low-foam gel at night is usually enough; in the morning a splash of water or a mild rinse will do." },
      { heading: "Sunscreen is non-negotiable", text: "Cloud cover blocks very little UVA. Choose a gel or fluid SPF that dries matte, and reapply with a powder or mist if you're outdoors." },
    ],
    related: ["polar-hydra-essence", "niacinamide-10-booster", "tide-pool-gel-moisturizer", "gel-spf-50-shield"],
  },
  {
    slug: "reading-an-ingredient-list",
    title: "How to read an ingredient list in sixty seconds",
    dek: "Percentages, order of concentration, and the three words worth looking for first.",
    category: "Education",
    readTime: "4 min",
    date: "2026-09-02",
    tone: "#efe2c6",
    body: [
      { text: "Ingredient lists are written in descending order of concentration down to 1%. After that, ingredients can appear in any order. That's why a 'hero' extract appearing after the preservative is probably present in tiny amounts." },
      { heading: "Look for the active first", text: "If a product leads with a named active and a percentage, such as niacinamide 10% or retinal 0.1%, you know what it's built to do. If the marketing names an ingredient the list buries, adjust your expectations." },
      { heading: "Fragrance isn't a villain, but it's a variable", text: "For reactive skin, 'parfum' and essential oils are the most common triggers. If you're patch-testing, start with fragrance-free formulas so you can isolate what works." },
    ],
    related: ["vitamin-c-15-serum", "nordic-night-retinal", "kawakawa-repair-serum"],
  },
  {
    slug: "little-skin",
    title: "Little skin: what babies and children actually need",
    dek: "A paediatric dermatologist's shortlist: less product, fewer ingredients, more moisture.",
    category: "Family",
    readTime: "6 min",
    date: "2026-10-21",
    tone: "#e1e6d6",
    body: [
      { text: "A baby's skin barrier is up to 30% thinner than an adult's and loses water faster. The goal is not a routine but protection: gentle cleansing, consistent moisture and shade." },
      { heading: "Wash less than you think", text: "Two or three baths a week with a mild, tear-free wash is plenty for most infants. Daily water exposure without moisturiser afterwards can leave skin dry and itchy." },
      { heading: "Moisturise straight after the bath", text: "Pat dry, then apply a fragrance-free lotion within three minutes, while skin is still damp. Ceramides and oat help reinforce a developing barrier." },
      { heading: "Mineral sunscreen from six months", text: "Before six months, shade and clothing are best. After that, choose a zinc-oxide sunscreen and reapply after water play." },
    ],
    related: ["little-cloud-baby-wash", "soft-leaf-baby-lotion", "sunny-kids-spf-50", "nappy-rescue-balm"],
  },
];
