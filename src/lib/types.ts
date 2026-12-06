export type Audience = "women" | "men" | "kids";

export type SkinType = "dry" | "oily" | "combination" | "normal" | "sensitive";

export type ConcernSlug =
  | "hydration"
  | "acne"
  | "ageing"
  | "brightening"
  | "sensitivity"
  | "oil-control"
  | "pigmentation"
  | "barrier";

export type ProductType =
  | "cleanser"
  | "toner"
  | "serum"
  | "moisturizer"
  | "cream"
  | "lotion"
  | "sunscreen"
  | "mask"
  | "soap"
  | "oil"
  | "shaving"
  | "balm";

/** Drives the packaging illustration used in place of photography. */
export type Packaging = "dropper" | "pump" | "jar" | "tube" | "bar" | "bottle";

export interface Brand {
  slug: string;
  name: string;
  origin: string;
  founded: number;
  tagline: string;
  description: string;
  /** Packaging colour used for the brand's products and monogram. */
  color: string;
  ink: string;
  featured: boolean;
}

export interface Concern {
  slug: ConcernSlug;
  name: string;
  blurb: string;
  tone: string;
}

export interface Variant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
}

export interface Review {
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  audience: Audience[];
  type: ProductType;
  packaging: Packaging;
  /** Photo URL (absolute, or a path under public/ such as /products/x.webp). Falls back to the illustration when absent. */
  image?: string;
  color: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviewCount: number;
  popularity: number;
  createdAt: string;
  stock: number;
  skinTypes: SkinType[];
  concerns: ConcernSlug[];
  description: string;
  benefits: string[];
  ingredients: string[];
  usage: string;
  variants: Variant[];
  reviews: Review[];
  bestseller: boolean;
  isNew: boolean;
}

export type SortKey = "popular" | "newest" | "price-asc" | "price-desc" | "rating";

export interface CatalogFilters {
  q?: string;
  audience?: Audience[];
  brands?: string[];
  types?: ProductType[];
  skinTypes?: SkinType[];
  concerns?: ConcernSlug[];
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  onSale?: boolean;
}
