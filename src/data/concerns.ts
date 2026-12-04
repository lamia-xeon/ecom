import type { Concern, ProductType, SkinType, Audience } from "@/lib/types";

export const concerns: Concern[] = [
  { slug: "hydration", name: "Hydration", blurb: "Plump, dewy, comfortable skin.", tone: "#cfdcd6" },
  { slug: "acne", name: "Blemishes", blurb: "Clear congestion without stripping.", tone: "#e5ddcf" },
  { slug: "ageing", name: "Fine Lines", blurb: "Firmness and visible renewal.", tone: "#ddd2c4" },
  { slug: "brightening", name: "Dullness", blurb: "Bring back an even glow.", tone: "#efe2c6" },
  { slug: "sensitivity", name: "Sensitivity", blurb: "Calm redness and reactivity.", tone: "#e6dcd8" },
  { slug: "oil-control", name: "Excess Oil", blurb: "Balance shine, refine pores.", tone: "#d6dccb" },
  { slug: "pigmentation", name: "Dark Spots", blurb: "Fade marks and uneven tone.", tone: "#e2d3bf" },
  { slug: "barrier", name: "Barrier Repair", blurb: "Rebuild skin's defences.", tone: "#d3d8cf" },
];

export const concernMap = Object.fromEntries(concerns.map((c) => [c.slug, c])) as Record<string, Concern>;

export const productTypes: { slug: ProductType; name: string }[] = [
  { slug: "cleanser", name: "Cleansers" },
  { slug: "toner", name: "Toners & Essences" },
  { slug: "serum", name: "Serums" },
  { slug: "moisturizer", name: "Moisturizers" },
  { slug: "cream", name: "Creams" },
  { slug: "lotion", name: "Lotions" },
  { slug: "sunscreen", name: "Sunscreen" },
  { slug: "mask", name: "Masks" },
  { slug: "soap", name: "Soaps" },
  { slug: "oil", name: "Oils" },
  { slug: "shaving", name: "Shaving" },
  { slug: "balm", name: "Balms" },
];

export const typeName = Object.fromEntries(productTypes.map((t) => [t.slug, t.name])) as Record<ProductType, string>;

export const skinTypes: { slug: SkinType; name: string }[] = [
  { slug: "dry", name: "Dry" },
  { slug: "oily", name: "Oily" },
  { slug: "combination", name: "Combination" },
  { slug: "normal", name: "Normal" },
  { slug: "sensitive", name: "Sensitive" },
];

export const audiences: { slug: Audience; name: string; line: string; tone: string }[] = [
  { slug: "women", name: "Women", line: "Serums, creams and rituals for every skin story.", tone: "#e8ddd0" },
  { slug: "men", name: "Men", line: "Clean, fast, considered grooming.", tone: "#c9cfc4" },
  { slug: "kids", name: "Kids", line: "Gentle, fragrance-free care for little skin.", tone: "#e1e6d6" },
];
