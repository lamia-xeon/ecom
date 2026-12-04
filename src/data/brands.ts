import type { Brand } from "@/lib/types";

// Demonstration data: every brand below is fictional.
export const brands: Brand[] = [
  {
    slug: "atelier-seve",
    name: "Atelier Sève",
    origin: "Dhaka, Bangladesh",
    founded: 2019,
    tagline: "Botanical formulas, slow-made.",
    description:
      "Our house label. Small-batch botanicals built around cold-pressed plant saps, with fragrance used sparingly and only where it earns its place.",
    color: "#c9d1bb",
    ink: "#2f3b2a",
    featured: true,
  },
  {
    slug: "nordhavn-lab",
    name: "Nordhavn Lab",
    origin: "Aarhus, Denmark",
    founded: 2014,
    tagline: "Cold-climate skin science.",
    description:
      "Short ingredient lists engineered for skin under stress: wind, low humidity and long winters. Clinical, quiet, effective.",
    color: "#d9dde0",
    ink: "#1f2a33",
    featured: true,
  },
  {
    slug: "kumo-ritual",
    name: "Kumo Ritual",
    origin: "Kyoto, Japan",
    founded: 2011,
    tagline: "Rice, camellia, patience.",
    description:
      "Layered hydration rituals drawn from fermented rice water and camellia oil. Textures that sink in like mist.",
    color: "#efe6dc",
    ink: "#5b3d2e",
    featured: true,
  },
  {
    slug: "petit-moss",
    name: "Petit Moss",
    origin: "Bristol, UK",
    founded: 2017,
    tagline: "Gentle by default.",
    description:
      "Paediatrician-reviewed care for babies and children. Fragrance-free, tear-free and tested on sensitive skin.",
    color: "#dde7d5",
    ink: "#3c5236",
    featured: true,
  },
  {
    slug: "ferrous-fern",
    name: "Ferrous & Fern",
    origin: "Portland, USA",
    founded: 2016,
    tagline: "Grooming without the fuss.",
    description:
      "Barber-grade shaving and face care for men. Matte finishes, clean woody notes and nothing that slows a morning down.",
    color: "#3a3f38",
    ink: "#e8e2d4",
    featured: true,
  },
  {
    slug: "lumen-theory",
    name: "Lumen Theory",
    origin: "Seoul, South Korea",
    founded: 2018,
    tagline: "Actives, precisely dosed.",
    description:
      "Transparent percentages and stable delivery systems for vitamin C, retinal and niacinamide. Results you can track.",
    color: "#f2ece0",
    ink: "#7a5a1e",
    featured: true,
  },
  {
    slug: "oud-ochre",
    name: "Oud & Ochre",
    origin: "Marrakech, Morocco",
    founded: 2013,
    tagline: "Body care as ceremony.",
    description:
      "Rich body butters, argan oils and hammam soaps, scented with resins and warm spice.",
    color: "#b98a5e",
    ink: "#fbf4ea",
    featured: false,
  },
  {
    slug: "mareva",
    name: "Mareva",
    origin: "Brittany, France",
    founded: 2009,
    tagline: "Mineral care from the Atlantic.",
    description:
      "Sea-kelp and marine-mineral complexes for supple, balanced skin. Light textures, sea-salt freshness.",
    color: "#c7d6d4",
    ink: "#1d3b3a",
    featured: false,
  },
  {
    slug: "halden-botanics",
    name: "Halden Botanics",
    origin: "Wellington, New Zealand",
    founded: 2015,
    tagline: "For skin that reacts.",
    description:
      "Barrier-first formulas for sensitive and reactive skin, built on oat, kawakawa and ceramides.",
    color: "#e6e1d3",
    ink: "#4a4a36",
    featured: false,
  },
  {
    slug: "saffron-row",
    name: "Saffron Row",
    origin: "Kolkata, India",
    founded: 2012,
    tagline: "Heritage botanicals, modern form.",
    description:
      "Turmeric, neem, saffron and sandalwood, reformulated with modern stability testing.",
    color: "#e4b15a",
    ink: "#3d2410",
    featured: false,
  },
];

export const brandMap = Object.fromEntries(brands.map((b) => [b.slug, b])) as Record<string, Brand>;
