## Goal
Replace the AI-looking product placeholders with photorealistic studio-style product photos across all collections (jewellery, silver, crystals).

## Approach
Regenerate all 30 product images in `src/assets/products/` using the **premium** image model with detailed photography prompts (DSLR, macro lens, soft studio lighting, seamless white/neutral background, sharp focus, realistic materials and reflections). Same filenames, so no code changes needed in `collections.ts` or `CollectionGrid.tsx`.

## Prompt style (per category)
- **Gold jewellery** (necklace, chain, rings, bali, tops, bridal set, bangles, pendants): "Professional product photography of [item] in 22k yellow gold, macro shot, soft diffused studio lighting, seamless white background, sharp focus, fine detail on engravings, subtle reflections, shot on DSLR 100mm macro lens, commercial jewellery catalog style."
- **Silver articles** (payal, kardhani, chains, utensils, thali, idols, coins, gift items, frames): "Professional product photography of sterling silver [item], polished finish, soft studio lighting, neutral light grey background, realistic reflections and highlights, sharp focus, commercial catalog style."
- **Crystals & stones** (amethyst geode/bracelet/stone, clear quartz, pyrite, rose quartz, citrine, black tourmaline, navratna, chakra set, healing stones): "Photorealistic macro photograph of natural [crystal], visible mineral facets and natural texture, soft diffused light, dark neutral background, vivid true-to-life colour, sharp focus, museum-quality specimen photography."

## Files affected
- Overwrites 30 files in `src/assets/products/*.jpg` (no path changes)
- No code changes

## Notes
- Uses premium tier — slower and higher cost but significantly more realistic than current `fast` tier output.
- Some categories (especially set pieces like "bridal set" or "navratna") may still look stylised because they depict groupings; final realism varies by item.
- If you want truly real photos of *your* inventory, uploading your own images via chat is still the best option — this plan only improves the AI placeholders.