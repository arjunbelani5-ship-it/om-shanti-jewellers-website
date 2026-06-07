// ============================================================
// EDIT THIS FILE TO UPDATE PRODUCT CATEGORIES & SUB-CATEGORIES
// ------------------------------------------------------------
// ALL product images live in: src/assets/products/
// To replace a photo, drop a new file with the SAME filename
// into src/assets/products/ — no code change needed.
//
// To add a NEW sub-category:
//   1. Place its image in src/assets/products/<name>.jpg
//   2. Add an import line in the IMAGES block below
//   3. Add an entry in the relevant array
//
// Any item without a dedicated photo will automatically show
// the shared "placeholder.jpg" (replace that one file to swap
// the default fallback everywhere).
// ============================================================

// ---------- IMAGES (single place for all image paths) -------
import placeholder from "@/assets/products/placeholder.jpg";

import goldNecklace from "@/assets/products/gold-necklace.jpg";
import goldChain from "@/assets/products/gold-chain.jpg";
import ringLadies from "@/assets/products/ring-ladies.jpg";
import baliLadies from "@/assets/products/bali-ladies.jpg";
import tops from "@/assets/products/tops.jpg";
import bridalSet from "@/assets/products/bridal-set.jpg";
import bangles from "@/assets/products/bangles.jpg";
import pendants from "@/assets/products/pendants.jpg";
import ringGents from "@/assets/products/ring-gents.jpg";

import payal from "@/assets/products/payal.jpg";
import silverChain from "@/assets/products/silver-chain.jpg";
import silverUtensils from "@/assets/products/silver-utensils.jpg";
import poojaThali from "@/assets/products/pooja-thali.jpg";
import silverIdol from "@/assets/products/silver-idol.jpg";
import silverCoins from "@/assets/products/silver-coins.jpg";
import silverGifts from "@/assets/products/silver-gifts.jpg";
import silverFrame from "@/assets/products/silver-frame.jpg";

import amethystGeode from "@/assets/products/amethyst-geode.jpg";
import amethystBracelet from "@/assets/products/amethyst-bracelet.jpg";
import amethystStone from "@/assets/products/amethyst-stone.jpg";
import clearQuartz from "@/assets/products/clear-quartz.jpg";
import pyrite from "@/assets/products/pyrite.jpg";
import roseQuartz from "@/assets/products/rose-quartz.jpg";
import citrine from "@/assets/products/citrine.jpg";
import blackTourmaline from "@/assets/products/black-tourmaline.jpg";
import navratna from "@/assets/products/navratna.jpg";
import chakraSet from "@/assets/products/chakra-set.jpg";
import healingStones from "@/assets/products/healing-stones.jpg";

// ---------- TYPES -------------------------------------------
// NOTE: Every category & sub-category supports a MAIN image (`image`) and an
// OPTIONAL list of additional gallery photos (`gallery`). To swap any image
// later, just replace the file inside src/assets/products/ (keep the same
// filename) — no code change required. To add more gallery photos to an
// item, add new files to src/assets/products/, import them at the top of
// this file, and push them into the item's `gallery` array.
export interface Collection {
  name: string;
  description: string;
  price?: string;
  image?: string;
  /** Optional gallery of additional sub-images for this item. */
  gallery?: string[];
  /** Optional per-item cursor theme override (e.g. "numerology" on the Numerology service). */
  cursor?: "gold" | "silver" | "crystal" | "astrology" | "numerology";
}

// Shorthand: use placeholder when no specific photo yet
const ph = placeholder;

// ---------- CATEGORY BANNER IMAGES --------------------------
// Main hero image shown at the top of each category page.
// Replace any of these files in src/assets/products/ to swap.
export const categoryImages = {
  jewellery: goldNecklace,
  silver: silverUtensils,
  crystals: amethystGeode,
  gemstones: navratna,
  astrology: ph,
};

// ============================================================
// GOLD JEWELLERY
// ============================================================
export const jewellery: Collection[] = [
  { name: "Rings", description: "Plain & designer gold rings for ladies and gents — daily and occasion wear.", image: ringLadies },
  { name: "Chains", description: "Hallmarked gold chains in classic and modern patterns, multiple weights.", image: goldChain },
  { name: "Mangalsutra", description: "Traditional mangalsutras — single line, double line and designer styles.", image: ph },
  { name: "Pendants", description: "Religious and fashion pendants in 22k hallmarked gold.", image: pendants },
  { name: "Earrings", description: "Jhumkas, hoops, chandbalis and statement gold earrings.", image: baliLadies },
  { name: "Tops & Studs", description: "Lightweight tops and studs — perfect for everyday wear.", image: tops },
  { name: "Bangles", description: "Plain, cut-work and engraved gold bangles & kadas.", image: bangles },
  { name: "Bracelets", description: "Gold bracelets for women and men in elegant designs.", image: ph },
  { name: "Necklaces", description: "Traditional haar, chokers and contemporary gold necklaces.", image: goldNecklace },
  { name: "Bridal Sets", description: "Complete bridal sets — necklace, earrings, maang tikka and more.", image: bridalSet },
  { name: "Men's Jewellery", description: "Gold chains, rings, kadas and bracelets crafted for gents.", image: ringGents },
  { name: "Children's Jewellery", description: "Safe, comfortable gold jewellery for kids — earrings, chains, bangles.", image: ph },
  { name: "Daily Wear Jewellery", description: "Light, durable pieces designed for everyday elegance.", image: ph },
  { name: "Custom Jewellery", description: "Made-to-order designs — share your inspiration, we craft it.", image: ph },
];

// ============================================================
// SILVER ARTICLES
// ============================================================
export const silverArticles: Collection[] = [
  { name: "Silver Glasses", description: "Pure silver drinking glasses — heirloom-quality tableware.", image: silverUtensils },
  { name: "Silver Bowls", description: "Hallmarked silver bowls for daily and ceremonial use.", image: ph },
  { name: "Silver Plates", description: "Pure silver plates for pooja and gifting.", image: ph },
  { name: "Silver Spoons", description: "Sterling silver spoons — sets and single pieces.", image: ph },
  { name: "Silver Pooja Items", description: "Pooja thalis, kalash, diyas, bells and accessories.", image: poojaThali },
  { name: "Silver Coins", description: "999 fine silver coins — Lakshmi-Ganesh, Durga and custom designs.", image: silverCoins },
  { name: "Silver Idols", description: "Idols of Ganesha, Lakshmi, Krishna and other deities.", image: silverIdol },
  { name: "Silver Kalash", description: "Pure silver kalash for pooja, weddings and housewarmings.", image: ph },
  { name: "Silver Gift Articles", description: "Curated silver gifts for weddings, birthdays and festivals.", image: silverGifts },
  { name: "Silver Decorative Items", description: "Decorative silver pieces for home and office.", image: silverFrame },
  { name: "Silver Dinner Sets", description: "Complete pure silver dinner sets for special occasions.", image: ph },
  { name: "Silver Jewellery", description: "Payal, kardhani, chains, rings and earrings in pure silver.", image: payal },
];

// ============================================================
// CRYSTALS
// ============================================================
export const crystals: Collection[] = [
  { name: "Crystal Bracelets", description: "Authentic crystal bead bracelets for healing and intention.", image: amethystBracelet },
  { name: "Seven Chakra Tree", description: "Hand-crafted seven-chakra trees for harmony and energy flow.", image: chakraSet },
  { name: "Crystal Trees", description: "Decorative crystal trees in amethyst, rose quartz, citrine and more.", image: ph },
  { name: "Raw Crystals", description: "Natural raw crystal specimens — unpolished, authentic energy.", image: amethystStone },
  { name: "Tumbled Stones", description: "Pocket-friendly tumbled stones in a wide variety.", image: healingStones },
  { name: "Crystal Pyramids", description: "Crystal pyramids for vastu, meditation and energy work.", image: ph },
  { name: "Crystal Spheres", description: "Polished crystal spheres for clarity and balance.", image: clearQuartz },
  { name: "Crystal Towers", description: "Crystal point towers to amplify and direct energy.", image: ph },
  { name: "Crystal Pendants", description: "Wearable crystal pendants on silver or thread.", image: ph },
  { name: "Crystal Rings", description: "Crystal rings set in silver — by stone and finger size.", image: ph },
  { name: "Crystal Sets", description: "Curated crystal sets for specific intentions and goals.", image: ph },
  { name: "Healing Kits", description: "Beginner & advanced kits — stones, guide and cleansing tools.", image: ph },
  { name: "Reiki Crystals", description: "Reiki-charged crystals for practitioners and learners.", image: ph },
  { name: "Wealth Crystals", description: "Pyrite, citrine, green jade and other prosperity stones.", image: pyrite },
  { name: "Protection Crystals", description: "Black tourmaline, obsidian and shungite for energetic protection.", image: blackTourmaline },
  { name: "Study & Career Crystals", description: "Fluorite, sodalite and clear quartz for focus & success.", image: ph },
  { name: "Love & Relationship Crystals", description: "Rose quartz, rhodonite and garnet for love & harmony.", image: roseQuartz },
];

// ============================================================
// GEMSTONES (precious & semi-precious)
// ============================================================
export const gemstones: Collection[] = [
  { name: "Ruby (Manik)", description: "Sun's gemstone — leadership, confidence and vitality.", image: ph },
  { name: "Pearl (Moti)", description: "Moon's gemstone — peace, emotional balance and clarity.", image: ph },
  { name: "Red Coral (Moonga)", description: "Mars's gemstone — courage, energy and protection.", image: ph },
  { name: "Emerald (Panna)", description: "Mercury's gemstone — intellect, communication and growth.", image: ph },
  { name: "Yellow Sapphire (Pukhraj)", description: "Jupiter's gemstone — wisdom, wealth and good fortune.", image: ph },
  { name: "Diamond (Heera)", description: "Venus's gemstone — love, luxury and creative expression.", image: ph },
  { name: "Blue Sapphire (Neelam)", description: "Saturn's gemstone — discipline, focus and success.", image: ph },
  { name: "Hessonite (Gomed)", description: "Rahu's gemstone — clarity, removes confusion and obstacles.", image: ph },
  { name: "Cat's Eye (Lehsunia)", description: "Ketu's gemstone — intuition, protection and spiritual insight.", image: ph },
  { name: "Semi-Precious Gemstones", description: "Curated selection of authentic semi-precious stones.", image: citrine },
];

// ============================================================
// ASTROLOGY & SPIRITUAL SERVICES
// ============================================================
export const astrologyServices: Collection[] = [
  { name: "Crystal Consultation", description: "Find the right crystals for your goals, energy and intentions.", price: "₹99" },
  { name: "Vedic Numerology", description: "Numerology based on your name and date of birth.", price: "₹199", cursor: "numerology" },
  { name: "Lo Shu Grid Analysis", description: "Lo Shu grid reading revealing strengths, weaknesses and life numbers.", price: "₹199" },
  { name: "Gemstone Recommendation", description: "Authentic gemstone advice with wearing rituals and timings.", price: "₹199" },
  { name: "Navgrah Stone Guidance", description: "Right gemstone recommendation based on your planetary chart.", price: "₹199" },
  { name: "Basic Kundali Review", description: "Essential birth-chart review with planetary overview and key remedies.", price: "₹299" },
  { name: "Reiki Healing", description: "Energy healing sessions for emotional and physical well-being.", price: "₹299" },
  { name: "Career Guidance", description: "Astrological insights on career direction, timing and growth.", price: "₹399" },
  { name: "Detailed Kundali Analysis", description: "Comprehensive Kundali analysis covering all 12 houses, dashas and detailed remedies.", price: "₹499" },
  { name: "Business Consultation", description: "Muhurat selection, partnerships and growth planning.", price: "₹499" },
  { name: "Marriage Compatibility", description: "Kundli matching and compatibility analysis for couples.", price: "₹499" },
  { name: "Complete Spiritual Consultation", description: "Full spiritual guidance combining astrology, numerology, crystals and energy healing.", price: "₹999" },
  { name: "Premium Signature Consultation", description: "The ultimate personalised consultation — every aspect of your life analysed in depth.", price: "₹11,000" },
];
