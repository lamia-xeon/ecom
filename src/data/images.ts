import type { Packaging } from "@/lib/types";

/**
 * Free stock photography from Unsplash (https://unsplash.com/license), grouped by packaging type.
 * These are generic product shots, not photos of the actual (illustrative) products in the catalogue.
 * Replace with your own studio photos by setting `image` on a product row in products.ts.
 */
const pools: Record<Packaging, string[]> = {
  dropper: [
    "1713768704571-6aeb0d0e5105",
    "1707539160277-e39464517645",
    "1576426863848-c21f53c60b19",
    "1608571424237-381e6b43a2a7",
    "1710410815589-dd83514104d0",
    "1679394270597-e90694d70350",
    "1741896135512-084b251887f7",
    "1605040056130-38d9faad3534",
    "1676809180101-1f215d615829",
    "1690368892771-566e77c3b352",
    "1608571702600-5a5419d31475",
    "1671493235081-5842463637cd",
  ],
  pump: [
    "1631390179406-0bfe17e9f89d",
    "1597931752949-98c74b5b159f",
    "1623143445418-40c192fa3d11",
    "1686831889383-290d9bab10e6",
    "1772037533346-203fc4d2dca0",
    "1762760625095-a8401a4206ed",
    "1771535626784-7de36a960c1a",
    "1785144983448-03332e5eeeb8",
    "1601049541079-473f79fd3746",
    "1619451379285-b8f2894897b2",
    "1787074637736-55969c9bbd42",
  ],
  jar: [
    "1763503839418-2b45c3d7a3c3",
    "1786171128252-716f3915293d",
    "1688413427501-3e4fac58ede1",
    "1765964492963-b0aa8c172431",
    "1772191530787-b9546da02fbc",
    "1764694071508-e4b1efcd39bc",
    "1768235146447-26b1549f845a",
    "1611080541599-8c6dbde6ed28",
    "1785581778868-79100f7fe56c",
    "1763503834047-ac85c4105c0b",
    "1611080541626-4ecc5ead618d",
    "1763503836825-97f5450d155a",
  ],
  tube: [
    "1616750819456-5cdee9b85d22",
    "1638609927040-8a7e97cd9d6a",
    "1741896136021-ae070f0b6f24",
    "1686831451910-be038fcaa48c",
    "1616740794225-63e524d43ec7",
    "1712168044214-f5a272c23a5b",
    "1691162320269-51243faf9951",
    "1639996113206-d9d1817c1aab",
    "1638609927252-9982beed7af8",
    "1616750819574-7e38aa8046fa",
  ],
  bottle: [
    "1597317628840-d3472f7aa7fc",
    "1770717984664-1c266191d8e4",
    "1627811015433-368c148f6c3c",
    "1575249142951-35b95b9bb5b7",
    "1772023042063-ef4ae9bc6d39",
  ],
  bar: [
    "1546552768-9e3a94b38a59",
    "1607006344152-62699f97b42c",
    "1600857544200-b2f666a9a2ec",
    "1542038335240-86aea625b913",
  ],
};

/** The nth product of a packaging type gets the nth photo of its pool (wrapping if the pool is shorter). */
export function stockImage(packaging: Packaging, nth: number) {
  const pool = pools[packaging];
  return `https://images.unsplash.com/photo-${pool[nth % pool.length]}`;
}

/** Unsplash serves resized, cropped variants via URL params (4:5, matching the product frames). */
export function sizedImage(src: string, width: number) {
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  return `${src}?w=${width}&h=${Math.round(width * 1.25)}&fit=crop&crop=entropy&auto=format&q=75`;
}

/** Editorial photography for the home page (Unsplash, free licence). */
export const homeImages = {
  hero: "https://images.unsplash.com/photo-1793539267098-43390cb7ba2e",
  audience: {
    women: "https://images.unsplash.com/photo-1702312686957-572286d28e11",
    men: "https://images.unsplash.com/photo-1775127741091-cb7c89cedc78",
    kids: "https://images.unsplash.com/photo-1630305130592-210da48f151e",
  },
} as const;

/** A crop of an Unsplash photo at an exact width × height. */
export function croppedImage(src: string, width: number, height: number) {
  return `${src}?w=${width}&h=${height}&fit=crop&crop=entropy&auto=format&q=75`;
}
