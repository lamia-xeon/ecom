import type { Audience, ConcernSlug, Packaging, Product, ProductType, Review, SkinType } from "@/lib/types";
import { brandMap } from "./brands";
import { slugify } from "@/lib/format";
import { stockImage } from "./images";

// Demonstration catalogue. Names, prices, ratings and reviews are illustrative only.

type Row = {
  name: string;
  brand: string;
  type: ProductType;
  pack: Packaging;
  aud: string; // "w" | "m" | "k", combined, e.g. "wm"
  price: number;
  was?: number;
  concerns: ConcernSlug[];
  skin?: SkinType[];
  color?: string;
  /** Your own photo; overrides the stock image. */
  image?: string;
  desc: string;
  ing: string[];
  ben: string[];
  sizes: string[];
};

const ALL: SkinType[] = ["dry", "oily", "combination", "normal", "sensitive"];

const rows: Row[] = [
  // Atelier Sève
  { name: "Sap Renewal Serum", brand: "atelier-seve", type: "serum", pack: "dropper", aud: "w", price: 3200, concerns: ["ageing", "hydration"], skin: ["dry", "normal", "combination"], desc: "A silk-weight serum built on cold-pressed birch sap and bakuchiol that smooths texture overnight without the sting of retinol.", ing: ["Birch Sap", "Bakuchiol", "Squalane", "Panthenol"], ben: ["Softens the look of fine lines", "Retinol-free, pregnancy-friendly", "Absorbs in under a minute"], sizes: ["30 ml", "50 ml"] },
  { name: "Green Fig Gel Cleanser", brand: "atelier-seve", type: "cleanser", pack: "pump", aud: "wm", price: 1450, concerns: ["oil-control", "hydration"], desc: "A low-foam gel that lifts sunscreen and city grime while leaving skin soft, never tight.", ing: ["Fig Extract", "Glycerin", "Coco-Glucoside", "Allantoin"], ben: ["pH-balanced 5.5", "Removes SPF in one pass", "No squeaky-clean tightness"], sizes: ["150 ml", "300 ml"] },
  { name: "Moss Barrier Cream", brand: "atelier-seve", type: "cream", pack: "jar", aud: "w", price: 2650, was: 2950, concerns: ["barrier", "sensitivity"], skin: ["dry", "sensitive", "normal"], desc: "A cushioning cream with ceramides and Icelandic moss that seals in moisture through humid days and air-conditioned nights.", ing: ["Ceramide NP", "Icelandic Moss", "Shea Butter", "Cholesterol"], ben: ["Restores the moisture barrier", "48-hour comfort", "Fragrance-free"], sizes: ["50 ml"] },
  { name: "Vetiver Body Lotion", brand: "atelier-seve", type: "lotion", pack: "pump", aud: "wm", price: 1350, concerns: ["hydration"], desc: "A fast-absorbing body lotion with a dry, earthy vetiver note. Leaves skin satin, not slick.", ing: ["Vetiver Oil", "Aloe Leaf Juice", "Oat Lipids", "Glycerin"], ben: ["Absorbs instantly", "Light earthy scent", "Suits warm climates"], sizes: ["250 ml", "500 ml"] },
  { name: "Rose Clay Ritual Mask", brand: "atelier-seve", type: "mask", pack: "jar", aud: "w", price: 1900, concerns: ["oil-control", "brightening"], skin: ["oily", "combination", "normal"], desc: "A ten-minute mask of French pink clay and rosehip that draws out congestion and leaves a soft-focus glow.", ing: ["Pink Kaolin", "Rosehip Oil", "Niacinamide", "Rose Water"], ben: ["Refines pores in 10 minutes", "Won't over-dry", "Brightens instantly"], sizes: ["75 ml"] },
  { name: "Cedar Daily SPF 50", brand: "atelier-seve", type: "sunscreen", pack: "tube", aud: "wm", price: 1750, concerns: ["pigmentation", "ageing"], desc: "A sheer, no-white-cast mineral-hybrid sunscreen that sits beautifully under makeup.", ing: ["Zinc Oxide", "Tinosorb S", "Cedar Leaf Extract", "Vitamin E"], ben: ["SPF 50 PA++++", "Invisible on all skin tones", "Sweat-resistant"], sizes: ["50 ml"] },

  // Nordhavn Lab
  { name: "Polar Hydra Essence", brand: "nordhavn-lab", type: "toner", pack: "bottle", aud: "wm", price: 2100, concerns: ["hydration", "barrier"], desc: "A watery essence with five weights of hyaluronic acid and birch water for deep, layered hydration.", ing: ["Hyaluronic Acid Complex", "Birch Water", "Beta-Glucan", "Betaine"], ben: ["Hydrates 5 skin layers", "Preps for serums", "Alcohol-free"], sizes: ["120 ml", "200 ml"] },
  { name: "Fjord Recovery Moisturizer", brand: "nordhavn-lab", type: "moisturizer", pack: "jar", aud: "wm", price: 2800, concerns: ["barrier", "sensitivity", "hydration"], skin: ["dry", "sensitive", "normal"], desc: "A lightweight-but-rich moisturiser with cloudberry seed oil and ceramides, made for skin under stress.", ing: ["Cloudberry Seed Oil", "Ceramide Complex", "Niacinamide 2%", "Squalane"], ben: ["Calms wind-burned skin", "Non-comedogenic", "Clinically tested"], sizes: ["50 ml", "100 ml"] },
  { name: "Arctic Clarity Serum", brand: "nordhavn-lab", type: "serum", pack: "dropper", aud: "m", price: 2950, concerns: ["acne", "oil-control"], skin: ["oily", "combination"], desc: "A clear serum with 2% salicylic acid and zinc PCA that keeps pores clear without drying out skin.", ing: ["Salicylic Acid 2%", "Zinc PCA", "Lingonberry Extract", "Panthenol"], ben: ["Unclogs pores", "Reduces shine by midday", "Gentle enough daily"], sizes: ["30 ml"] },
  { name: "Tundra Cleansing Balm", brand: "nordhavn-lab", type: "cleanser", pack: "jar", aud: "w", price: 2400, was: 2700, concerns: ["hydration", "barrier"], skin: ["dry", "normal", "sensitive"], desc: "A sherbet balm that melts long-wear makeup and SPF into a milky rinse.", ing: ["Sea Buckthorn Oil", "Oat Kernel Oil", "Polyglyceryl-4 Oleate", "Vitamin E"], ben: ["Melts waterproof makeup", "Rinses clean", "Leaves skin cushioned"], sizes: ["100 ml"] },
  { name: "Nordic Night Retinal", brand: "nordhavn-lab", type: "serum", pack: "dropper", aud: "w", price: 3600, concerns: ["ageing", "pigmentation"], skin: ["normal", "combination", "oily"], desc: "Encapsulated 0.1% retinaldehyde that works up to 11x faster than retinol, buffered with bilberry.", ing: ["Retinal 0.1%", "Bilberry Extract", "Squalane", "Bisabolol"], ben: ["Visible renewal in 4 weeks", "Low irritation", "Night use only"], sizes: ["30 ml"] },

  // Kumo Ritual
  { name: "Rice Milk Toner", brand: "kumo-ritual", type: "toner", pack: "bottle", aud: "w", price: 1850, concerns: ["brightening", "hydration"], desc: "A milky toner of fermented rice water that softens and brightens with every layer.", ing: ["Fermented Rice Water", "Sake Lees", "Glycerin", "Arbutin"], ben: ["Softens immediately", "Evens tone over time", "Layerable"], sizes: ["150 ml", "300 ml"] },
  { name: "Camellia Cleansing Oil", brand: "kumo-ritual", type: "oil", pack: "pump", aud: "wm", price: 2200, concerns: ["hydration", "acne"], desc: "A featherweight camellia oil that emulsifies on contact with water and lifts blackhead-causing sebum.", ing: ["Camellia Seed Oil", "Rice Bran Oil", "Green Tea", "Polysorbate 80"], ben: ["Dissolves sebum plugs", "No residue", "Double-cleanse first step"], sizes: ["150 ml"] },
  { name: "Cloud Water Cream", brand: "kumo-ritual", type: "moisturizer", pack: "jar", aud: "w", price: 2750, concerns: ["hydration", "oil-control"], skin: ["oily", "combination", "normal"], desc: "A gel-cream that bursts into water on contact. Hydration without weight.", ing: ["Ceramide AP", "Rice Ferment Filtrate", "Hyaluronic Acid", "Yuzu Extract"], ben: ["Weightless finish", "Hydrates for 72 hours", "Makeup grips beautifully"], sizes: ["50 ml"] },
  { name: "Matcha Enzyme Powder", brand: "kumo-ritual", type: "cleanser", pack: "bottle", aud: "w", price: 1950, concerns: ["brightening", "acne"], skin: ["oily", "combination", "normal"], desc: "A powder that activates with water into a creamy enzyme foam, polishing away dullness.", ing: ["Papain", "Matcha", "Rice Powder", "Kaolin"], ben: ["Gentle daily exfoliation", "Brighter skin in one use", "Travel-friendly"], sizes: ["50 g"] },
  { name: "Yuzu Eye Balm", brand: "kumo-ritual", type: "balm", pack: "tube", aud: "w", price: 2350, concerns: ["ageing", "hydration"], desc: "A cooling balm for the under-eye with yuzu ceramides and caffeine.", ing: ["Caffeine", "Yuzu Ceramides", "Peptide Complex", "Shea"], ben: ["Depuffs in minutes", "Smooths crepiness", "Ophthalmologist tested"], sizes: ["15 ml"] },

  // Petit Moss
  { name: "Little Cloud Baby Wash", brand: "petit-moss", type: "cleanser", pack: "pump", aud: "k", price: 950, concerns: ["sensitivity"], skin: ["sensitive", "dry", "normal"], desc: "A tear-free hair-and-body wash with oat and calendula, mild enough from day one.", ing: ["Colloidal Oat", "Calendula", "Coco-Betaine", "Glycerin"], ben: ["Tear-free", "Fragrance-free", "Paediatrician reviewed"], sizes: ["250 ml", "500 ml"] },
  { name: "Soft Leaf Baby Lotion", brand: "petit-moss", type: "lotion", pack: "pump", aud: "k", price: 1050, concerns: ["hydration", "sensitivity"], skin: ["sensitive", "dry", "normal"], desc: "A soft daily lotion for baby skin with shea and ceramides. No fragrance, no fuss.", ing: ["Shea Butter", "Ceramide NP", "Sunflower Oil", "Allantoin"], ben: ["24-hour moisture", "Suitable from birth", "Dermatologist tested"], sizes: ["200 ml", "400 ml"] },
  { name: "Puddle Bar Gentle Soap", brand: "petit-moss", type: "soap", pack: "bar", aud: "k", price: 450, concerns: ["sensitivity"], skin: ALL, desc: "A cold-processed oat milk bar that cleans muddy knees without drying.", ing: ["Oat Milk", "Olive Oil", "Coconut Oil", "Shea"], ben: ["Plastic-free", "Fragrance-free", "Long-lasting bar"], sizes: ["100 g"] },
  { name: "Nappy Rescue Balm", brand: "petit-moss", type: "balm", pack: "tube", aud: "k", price: 850, concerns: ["barrier", "sensitivity"], skin: ["sensitive", "dry"], desc: "A zinc-rich barrier balm that soothes and protects nappy areas overnight.", ing: ["Zinc Oxide 15%", "Calendula", "Lanolin", "Beeswax"], ben: ["Calms redness overnight", "Forms a breathable shield", "Easy to wipe off"], sizes: ["75 ml"] },
  { name: "Sunny Kids SPF 50", brand: "petit-moss", type: "sunscreen", pack: "tube", aud: "k", price: 1150, concerns: ["sensitivity"], skin: ALL, desc: "A 100% mineral sunscreen for kids that rubs in clear and stays put through play.", ing: ["Zinc Oxide 20%", "Sunflower Oil", "Vitamin E", "Aloe"], ben: ["Water-resistant 80 min", "Mineral only", "Tear-free"], sizes: ["100 ml"] },
  { name: "Bedtime Calm Bath Oil", brand: "petit-moss", type: "oil", pack: "bottle", aud: "k", price: 1250, concerns: ["hydration", "sensitivity"], skin: ["dry", "sensitive", "normal"], desc: "A few drops in the bath leave skin soft for sleepy, cuddly bedtimes.", ing: ["Sweet Almond Oil", "Chamomile", "Jojoba Oil", "Vitamin E"], ben: ["Softens dry patches", "Gentle chamomile", "Non-slip formula"], sizes: ["150 ml"] },

  // Ferrous & Fern
  { name: "Iron Fern Face Wash", brand: "ferrous-fern", type: "cleanser", pack: "tube", aud: "m", price: 1100, concerns: ["oil-control", "acne"], skin: ["oily", "combination", "normal"], desc: "A charcoal-and-fern daily wash that strips oil, not skin. Wakes the face up in 30 seconds.", ing: ["Activated Charcoal", "Fern Extract", "Menthol", "Glycerin"], ben: ["Cuts shine", "Cooling finish", "Also preps for shaving"], sizes: ["150 ml"] },
  { name: "Matte Daily Moisturizer", brand: "ferrous-fern", type: "moisturizer", pack: "pump", aud: "m", price: 1650, concerns: ["oil-control", "hydration"], skin: ["oily", "combination", "normal"], desc: "A fast, matte moisturiser with SPF 30 for men who want one step and done.", ing: ["Niacinamide 4%", "Zinc PCA", "Octocrylene", "Green Tea"], ben: ["SPF 30 built in", "Shine-free all day", "Absorbs instantly"], sizes: ["75 ml"] },
  { name: "Cedar Smoke Shave Cream", brand: "ferrous-fern", type: "shaving", pack: "jar", aud: "m", price: 1350, concerns: ["sensitivity"], desc: "A dense lather with cedar and smoked vetiver that gives the blade maximum glide.", ing: ["Shea Butter", "Glycerin", "Cedarwood Oil", "Aloe"], ben: ["Close, cushioned shave", "Prevents razor burn", "Brush or hands"], sizes: ["150 ml"] },
  { name: "After Shave Recovery Balm", brand: "ferrous-fern", type: "balm", pack: "pump", aud: "m", price: 1450, was: 1650, concerns: ["sensitivity", "barrier"], desc: "Alcohol-free, cooling balm that calms bumps and redness straight after the shave.", ing: ["Witch Hazel", "Allantoin", "Bisabolol", "Cucumber"], ben: ["No sting", "Reduces razor bumps", "Non-greasy"], sizes: ["100 ml"] },
  { name: "Beard & Skin Oil", brand: "ferrous-fern", type: "oil", pack: "dropper", aud: "m", price: 1550, concerns: ["hydration"], desc: "A blend of argan and jojoba that tames beard itch and conditions the skin beneath.", ing: ["Argan Oil", "Jojoba Oil", "Cedar Atlas", "Vitamin E"], ben: ["Softens coarse hair", "Stops beard itch", "Light woody scent"], sizes: ["30 ml"] },
  { name: "Charcoal Body Bar", brand: "ferrous-fern", type: "soap", pack: "bar", aud: "m", price: 550, concerns: ["oil-control"], skin: ALL, desc: "A hefty bamboo charcoal bar for post-gym showers.", ing: ["Bamboo Charcoal", "Tea Tree", "Olive Oil", "Shea"], ben: ["Deep cleanses", "Plastic-free", "Fresh tea tree note"], sizes: ["150 g"] },

  // Lumen Theory
  { name: "Vitamin C 15 Serum", brand: "lumen-theory", type: "serum", pack: "dropper", aud: "wm", price: 2450, concerns: ["brightening", "pigmentation"], desc: "Stable 15% ethyl ascorbic acid with ferulic and vitamin E. Brightness you can measure.", ing: ["Ethyl Ascorbic Acid 15%", "Ferulic Acid", "Vitamin E", "Glutathione"], ben: ["Visibly brighter in 2 weeks", "Oxidation-resistant", "No orange tint"], sizes: ["20 ml", "30 ml"] },
  { name: "Niacinamide 10 Booster", brand: "lumen-theory", type: "serum", pack: "dropper", aud: "wm", price: 1650, concerns: ["oil-control", "acne", "pigmentation"], skin: ["oily", "combination", "normal"], desc: "10% niacinamide with 1% zinc to refine pores, balance oil and fade post-acne marks.", ing: ["Niacinamide 10%", "Zinc PCA 1%", "Tranexamic Acid", "Panthenol"], ben: ["Minimises the look of pores", "Fades marks", "Plays well with others"], sizes: ["30 ml"] },
  { name: "Peptide Firming Cream", brand: "lumen-theory", type: "cream", pack: "jar", aud: "w", price: 3400, was: 3800, concerns: ["ageing", "hydration"], skin: ["dry", "normal", "combination"], desc: "A rich cream with a nine-peptide complex and collagen-supporting copper peptides.", ing: ["Copper Tripeptide", "Matrixyl 3000", "Ceramide NP", "Squalane"], ben: ["Firmer feel in 4 weeks", "Rich but not heavy", "Day and night"], sizes: ["50 ml"] },
  { name: "AHA BHA Clarifying Toner", brand: "lumen-theory", type: "toner", pack: "bottle", aud: "wm", price: 1750, concerns: ["acne", "brightening"], skin: ["oily", "combination", "normal"], desc: "A measured 7% glycolic and 1% salicylic toner for smoother, clearer skin overnight.", ing: ["Glycolic Acid 7%", "Salicylic Acid 1%", "Aloe", "Ginseng"], ben: ["Resurfaces overnight", "Clears congestion", "Use 3x weekly"], sizes: ["150 ml"] },
  { name: "Tranexamic Spot Fade", brand: "lumen-theory", type: "serum", pack: "dropper", aud: "w", price: 2650, concerns: ["pigmentation", "brightening"], desc: "A targeted serum combining 5% tranexamic acid with kojic acid for stubborn dark spots.", ing: ["Tranexamic Acid 5%", "Kojic Acid", "Alpha Arbutin", "Licorice Root"], ben: ["Fades spots in 6 weeks", "Safe for melasma-prone skin", "Fragrance-free"], sizes: ["30 ml"] },
  { name: "Gel SPF 50 Shield", brand: "lumen-theory", type: "sunscreen", pack: "tube", aud: "wm", price: 1550, concerns: ["oil-control", "pigmentation"], skin: ["oily", "combination", "normal"], desc: "A watery gel sunscreen with a matte finish, designed for humid days.", ing: ["Uvinul A Plus", "Tinosorb M", "Niacinamide", "Centella"], ben: ["Matte, no cast", "Humidity-proof", "SPF 50 PA++++"], sizes: ["50 ml"] },

  // Oud & Ochre
  { name: "Amber Oud Body Butter", brand: "oud-ochre", type: "cream", pack: "jar", aud: "wm", price: 2200, concerns: ["hydration"], skin: ["dry", "normal"], desc: "A whipped body butter with argan, shea and a warm resin of amber and oud.", ing: ["Shea Butter", "Argan Oil", "Cocoa Butter", "Amber Resin"], ben: ["Melts on contact", "Scent lasts all day", "Deeply nourishing"], sizes: ["200 ml"] },
  { name: "Pure Argan Elixir", brand: "oud-ochre", type: "oil", pack: "dropper", aud: "wm", price: 2600, concerns: ["hydration", "ageing"], skin: ["dry", "normal", "combination"], desc: "Cold-pressed Moroccan argan oil, women's-cooperative sourced. For face, body and hair.", ing: ["Argan Kernel Oil"], ben: ["Single ingredient", "Face, body and hair", "Fair-trade sourced"], sizes: ["30 ml", "100 ml"] },
  { name: "Black Hammam Soap", brand: "oud-ochre", type: "soap", pack: "jar", aud: "wm", price: 1350, concerns: ["brightening"], desc: "Traditional olive-paste savon noir. Pair with an exfoliating glove for smooth, renewed skin.", ing: ["Olive Paste", "Eucalyptus Oil", "Glycerin", "Potassium Hydroxide"], ben: ["Softens for exfoliation", "Traditional recipe", "Eucalyptus steam scent"], sizes: ["200 g"] },
  { name: "Saffron Rose Body Lotion", brand: "oud-ochre", type: "lotion", pack: "pump", aud: "w", price: 1650, was: 1850, concerns: ["hydration", "brightening"], desc: "A silky body lotion with Damask rose and saffron for luminous, scented skin.", ing: ["Rose Damascena", "Saffron Extract", "Prickly Pear Oil", "Glycerin"], ben: ["Luminous finish", "Long-lasting rose", "Quick absorbing"], sizes: ["250 ml"] },

  // Mareva
  { name: "Kelp Mineral Cleanser", brand: "mareva", type: "cleanser", pack: "pump", aud: "wm", price: 1550, concerns: ["oil-control", "hydration"], desc: "A sea-kelp gel that cleans deeply while marine minerals keep skin balanced.", ing: ["Laminaria Kelp", "Sea Salt", "Marine Minerals", "Glycerin"], ben: ["Balances oil", "Fresh sea-salt scent", "Soap-free"], sizes: ["200 ml"] },
  { name: "Tide Pool Gel Moisturizer", brand: "mareva", type: "moisturizer", pack: "jar", aud: "wm", price: 2350, concerns: ["hydration", "oil-control"], skin: ["oily", "combination", "normal"], desc: "A cooling marine gel with algae extracts. Ideal for humid weather.", ing: ["Spirulina", "Sea Fennel", "Hyaluronic Acid", "Algae Extract"], ben: ["Cooling, oil-free", "All-day freshness", "Non-comedogenic"], sizes: ["50 ml"] },
  { name: "Atlantic Night Mask", brand: "mareva", type: "mask", pack: "jar", aud: "w", price: 2550, concerns: ["hydration", "barrier"], skin: ["dry", "normal", "sensitive"], desc: "A sleeping mask of thermal sea water and red algae to wake up rested.", ing: ["Thermal Sea Water", "Red Algae", "Ceramides", "Squalane"], ben: ["Overnight plumping", "Wake to softer skin", "Non-transfer"], sizes: ["75 ml"] },
  { name: "Sea Salt Body Scrub", brand: "mareva", type: "mask", pack: "jar", aud: "wm", price: 1850, concerns: ["brightening"], desc: "Breton sea salt suspended in oils, buffing away dry skin and leaving a light veil of moisture.", ing: ["Guérande Sea Salt", "Sweet Almond Oil", "Kelp", "Vitamin E"], ben: ["Buffs rough patches", "Leaves skin oiled", "Bright, marine scent"], sizes: ["250 g"] },

  // Halden Botanics
  { name: "Oat Calm Cream Cleanser", brand: "halden-botanics", type: "cleanser", pack: "pump", aud: "wmk", price: 1450, concerns: ["sensitivity", "barrier"], skin: ["sensitive", "dry", "normal"], desc: "A milky, non-foaming cleanser that removes the day without disturbing reactive skin.", ing: ["Colloidal Oat", "Kawakawa", "Ceramide NP", "Glycerin"], ben: ["Non-foaming", "Suits eczema-prone skin", "Fragrance-free"], sizes: ["200 ml"] },
  { name: "Kawakawa Repair Serum", brand: "halden-botanics", type: "serum", pack: "dropper", aud: "w", price: 2750, concerns: ["sensitivity", "barrier"], skin: ["sensitive", "dry", "normal"], desc: "A soothing serum with native kawakawa and centella to quiet redness fast.", ing: ["Kawakawa Extract", "Centella Asiatica", "Panthenol 5%", "Madecassoside"], ben: ["Reduces visible redness", "Strengthens barrier", "Allergy tested"], sizes: ["30 ml"] },
  { name: "Ceramide Comfort Lotion", brand: "halden-botanics", type: "lotion", pack: "pump", aud: "wmk", price: 1600, concerns: ["barrier", "hydration", "sensitivity"], skin: ["sensitive", "dry", "normal"], desc: "A whole-family lotion with three ceramides for face and body.", ing: ["Ceramide Complex", "Oat Lipids", "Shea", "Niacinamide"], ben: ["Face and body", "From 6 months", "National Eczema Society friendly"], sizes: ["250 ml", "500 ml"] },
  { name: "Mānuka Healing Balm", brand: "halden-botanics", type: "balm", pack: "tube", aud: "wmk", price: 1250, concerns: ["barrier", "sensitivity"], desc: "A multipurpose balm with mānuka honey for dry patches, cuticles and chapped lips.", ing: ["Mānuka Honey", "Beeswax", "Lanolin", "Calendula"], ben: ["One balm, many uses", "Protects chapped skin", "Pocket size"], sizes: ["30 ml"] },

  // Saffron Row
  { name: "Turmeric Glow Face Pack", brand: "saffron-row", type: "mask", pack: "jar", aud: "w", price: 1350, concerns: ["brightening", "pigmentation"], desc: "A heritage ubtan of turmeric, chickpea and sandalwood reformulated to rinse clean, without staining.", ing: ["Turmeric", "Chickpea Flour", "Sandalwood", "Saffron"], ben: ["Instant radiance", "Non-staining", "Weekly ritual"], sizes: ["100 g"] },
  { name: "Neem Purifying Face Wash", brand: "saffron-row", type: "cleanser", pack: "tube", aud: "wm", price: 750, concerns: ["acne", "oil-control"], skin: ["oily", "combination", "normal"], desc: "A clarifying neem and tulsi wash for breakout-prone skin.", ing: ["Neem Leaf", "Tulsi", "Salicylic Acid 0.5%", "Aloe"], ben: ["Fights breakouts", "Daily gentle", "Herbal freshness"], sizes: ["100 ml"] },
  { name: "Kumkumadi Night Oil", brand: "saffron-row", type: "oil", pack: "dropper", aud: "w", price: 2950, was: 3300, concerns: ["pigmentation", "brightening", "ageing"], skin: ["dry", "normal", "combination"], desc: "A 16-herb Ayurvedic night oil with saffron for luminous, even skin by morning.", ing: ["Saffron", "Sandalwood Oil", "Vetiver", "Sesame Oil"], ben: ["Even tone overnight", "Ayurvedic 16-herb blend", "Rich, golden texture"], sizes: ["30 ml"] },
  { name: "Sandalwood Bath Soap", brand: "saffron-row", type: "soap", pack: "bar", aud: "wm", price: 400, concerns: ["hydration"], skin: ALL, desc: "A creamy sandalwood bar with a soft, woody scent that lingers on skin.", ing: ["Sandalwood Oil", "Coconut Oil", "Glycerin", "Milk Protein"], ben: ["Rich lather", "Classic sandalwood", "Gentle daily"], sizes: ["125 g"] },
  { name: "Saffron Kids Cold Cream", brand: "saffron-row", type: "cream", pack: "jar", aud: "k", price: 700, concerns: ["hydration", "barrier"], skin: ["dry", "normal", "sensitive"], desc: "A winter cold cream for kids with almond and a hint of saffron. Mild and comforting.", ing: ["Almond Oil", "Shea Butter", "Saffron", "Beeswax"], ben: ["Winter dryness relief", "Mild formula", "Face and body"], sizes: ["100 ml"] },
];

const authors = ["Nusrat A.", "Rafiq H.", "Tahmina S.", "Arif K.", "Sadia R.", "Imran M.", "Farzana J.", "Mehedi B.", "Lamisa T.", "Zubair C."];
const reviewPool: Omit<Review, "author" | "date" | "rating">[] = [
  { title: "Now a staple", body: "I've finished one bottle and already reordered. Texture is lovely and my skin feels calmer." },
  { title: "Works in humid weather", body: "Finally something that doesn't feel heavy in Dhaka summer. Sinks in quickly." },
  { title: "Gentle and effective", body: "No irritation at all, even on my sensitive cheeks. Visible difference after two weeks." },
  { title: "Beautiful packaging", body: "Feels premium on the shelf and the formula lives up to it." },
  { title: "Good, not miraculous", body: "Nice product, does what it says. Price is a little high but it lasts a long time." },
  { title: "My partner stole it", body: "Bought it for myself and now we both use it. Unscented enough for everyone." },
];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967295;
}

const defaultUsage: Record<ProductType, string> = {
  cleanser: "Massage onto damp skin morning and evening for 30–60 seconds, then rinse with lukewarm water.",
  toner: "After cleansing, press a few drops into skin with palms or sweep over with a cotton pad.",
  serum: "Apply 3–4 drops to clean skin before moisturiser. Introduce actives gradually and always follow with SPF by day.",
  moisturizer: "Smooth a pea-sized amount over face and neck as the last step of your routine, morning and evening.",
  cream: "Warm a small amount between fingertips and press into skin until absorbed.",
  lotion: "Apply generously to skin after bathing, while skin is still slightly damp.",
  sunscreen: "Apply two finger-lengths as the final morning step, 15 minutes before sun exposure. Reapply every two hours.",
  mask: "Apply an even layer to clean skin, leave for 10–15 minutes (or overnight if a sleeping mask), then rinse.",
  soap: "Work into a lather with water, massage over skin and rinse. Store dry between uses.",
  oil: "Warm 2–3 drops between palms and press onto skin, or add to your moisturiser.",
  shaving: "Work into a rich lather over wet stubble, shave with the grain, rinse with cool water.",
  balm: "Apply a thin layer to the affected area as often as needed.",
};

const sizeMultiplier = [1, 1.65, 2.5];

function build(row: Row, i: number): Product {
  const brand = brandMap[row.brand];
  const slug = slugify(`${row.name}`);
  const h = hash(slug);
  const h2 = hash(slug + "x");
  const rating = Math.round((4.1 + h * 0.85) * 10) / 10;
  const reviewCount = Math.floor(18 + h2 * 640);
  const popularity = Math.floor(h2 * 1000);
  const day = Math.floor(h * 330);
  const createdAt = new Date(Date.UTC(2026, 0, 1 + day)).toISOString().slice(0, 10);
  const stock = i % 13 === 7 ? 0 : Math.floor(4 + h * 80);
  const audience = row.aud.split("").map((c) => ({ w: "women", m: "men", k: "kids" })[c] as Audience);

  const variants = row.sizes.map((label, idx) => {
    const price = Math.round((row.price * sizeMultiplier[idx]) / 50) * 50;
    const compareAt = row.was ? Math.round((row.was * sizeMultiplier[idx]) / 50) * 50 : undefined;
    return { id: `${slug}-${slugify(label)}`, label, price, compareAt };
  });

  const nReviews = 2 + Math.floor(h * 3);
  const reviews: Review[] = Array.from({ length: nReviews }, (_, k) => {
    const r = reviewPool[(i + k * 2) % reviewPool.length];
    return {
      ...r,
      author: authors[(i * 3 + k) % authors.length],
      rating: Math.min(5, Math.max(3, Math.round(rating + (k === 1 ? -1 : 0.3)))),
      date: new Date(Date.UTC(2026, 9, 1 + ((i * 7 + k * 11) % 60))).toISOString().slice(0, 10),
    };
  });

  return {
    id: `p${String(i + 1).padStart(3, "0")}`,
    slug,
    name: row.name,
    brand: row.brand,
    audience,
    type: row.type,
    packaging: row.pack,
    image: row.image ?? stockImage(row.pack, rows.slice(0, i).filter((r) => r.pack === row.pack).length),
    color: row.color ?? brand.color,
    price: variants[0].price,
    compareAt: variants[0].compareAt,
    rating,
    reviewCount,
    popularity,
    createdAt,
    stock,
    skinTypes: row.skin ?? ALL,
    concerns: row.concerns,
    description: row.desc,
    benefits: row.ben,
    ingredients: row.ing,
    usage: defaultUsage[row.type],
    variants,
    reviews,
    bestseller: popularity > 700,
    isNew: day > 270,
  };
}

export const products: Product[] = rows.map(build);

export const productMap = Object.fromEntries(products.map((p) => [p.slug, p])) as Record<string, Product>;
