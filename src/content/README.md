# Editing product photos

All product and category images live in:

    src/assets/products/

Every image used on the website is mapped in one file:

    src/content/collections.ts

## Replace a photo (no code change)

1. Open `src/assets/products/`.
2. Drop your new photo in, using the **same filename** as the existing one
   (e.g. `gold-necklace.jpg`).
3. Save — the website updates automatically.

## Replace the default "Photo Coming Soon" placeholder

Any sub-category that doesn't have its own photo yet uses
`src/assets/products/placeholder.jpg`. Replace that single file to update
every placeholder slot at once.

## Replace a category banner

Category page banners are listed at the top of `src/content/collections.ts`
under `categoryImages`. They point to files in `src/assets/products/` — swap
the underlying image file (or change the import in that single block).

## Add a brand new sub-category

1. Place its photo in `src/assets/products/<your-name>.jpg`.
2. Open `src/content/collections.ts`.
3. Add an `import` line in the IMAGES block at the top.
4. Add a new `{ name, description, image }` entry in the right array
   (`jewellery`, `silverArticles`, `crystals`, `gemstones`, etc.).

## Editing text / contact details

- Business name, phone, address, hours: `src/content/site.ts`
- Sub-category names and descriptions: `src/content/collections.ts`

No other files need to be touched — the website structure stays the same
regardless of which photos or text you replace.

## Gallery images (multiple photos per item)

Every item in `collections.ts` supports an optional `gallery` array of
extra sub-images in addition to the main `image`:

```ts
{
  name: "Bridal Sets",
  description: "...",
  image: bridalSet,         // main image
  gallery: [bridalSet2, bridalSet3, bridalSet4], // optional extra images
}
```

To add gallery photos: drop the new files in `src/assets/products/`, add
`import` lines at the top of `collections.ts`, then push them into the
item's `gallery` array. No other code needs to change.

## Analytics (enable later)

Google Analytics and Google Search Console are pre-wired but disabled.
Open `src/content/site.ts` → `analytics` and paste your IDs when ready:

- `googleAnalyticsId` — e.g. `G-XXXXXXXXXX`
- `googleSearchConsoleToken` — verification meta-tag content value

The site will start reporting automatically; no other code change needed.
