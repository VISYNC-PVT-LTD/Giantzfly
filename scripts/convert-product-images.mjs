// Convert the PNG product photos in public/products/png into webp files named
// <slug>-main.webp (close-up) and <slug>.webp (bulk), like the rest of the catalogue.
// Usage: node scripts/convert-product-images.mjs
import fs from "fs";
import path from "path";
import sharp from "sharp";

const src = (...p) => path.join("public/products/png", ...p);
const out = "public/products";

/** slug -> [main (close-up), secondary (bulk)] relative to public/products/png */
const map = {};
const pair = (slug, main, sub) => (map[slug] = [main, sub]);

const veg = ["karela-slices", "bhindi-cuts", "amla-shreds", "lemon-slices", "tomato-slices", "cherry-tomato-cuts"];
const vegFiles = ["Karela_Slices", "Bhindi_Cuts", "Amla_Shreds", "Lemon_Slices", "Tomato_Slices", "Cherry_Tomato_Cuts"];
veg.forEach((slug, i) =>
  pair(slug, `Dehydrated_Vegetables/${String(i * 2 + 1).padStart(2, "0")}_${vegFiles[i]}_Closeup.png`, `Dehydrated_Vegetables/${String(i * 2 + 2).padStart(2, "0")}_${vegFiles[i]}_Bulk.png`),
);

const fruit = {
  "orange-slices": "Orange", "apple-slices": "Apple", "pineapple-slices": "Pineapple",
  "alphonso-mango-slices": "Alphonso_Mango", "strawberry-slices": "Strawberry", "golden-kiwi-slices": "Golden_Kiwi",
  "chikoo-slices": "Chikoo", "red-dragon-slices": "Red_Dragon_Fruit", "blueberry-whole": "Blueberry", "black-jamun": "Black_Jamun",
};
for (const [slug, f] of Object.entries(fruit)) pair(slug, `Fruit_Slices/${f}_Closeup_Fresh_Fruit.png`, `Fruit_Slices/${f}_Open_Bulk_Bag.png`);

const powders = ["blueberry", "acai-berry", "strawberry", "chikoo", "alphonso-mango", "raw-banana", "ripe-banana", "black-jamun", "pink-guava", "red-dragon", "orange-peel"];
powders.forEach((p, i) => pair(`${p}-powder`, `fruit powders/fruit${i + 1}closeup.png`, `fruit powders/fruit${i + 1}bulk.png`));

const grains = { "sprouted-jowar-atta": "jowar", "sprouted-ragi-atta": "ragi", "sprouted-rajgira-atta": "rajgira", "sprouted-bajra-atta": "bajra", "sprouted-wheat-atta": "wheat", "sprouted-chickpea-atta": "chickpeas", "sprouted-moong-atta": "moong", "sprouted-masoor-atta": "masoor", "sprouted-matki-atta": "matki" };
for (const [slug, g] of Object.entries(grains)) pair(slug, `Grains_Pulses/${g}1.png`, `Grains_Pulses/${g}2.png`);

const wv = { "beetroot-powder": "beet", "tomato-powder": "tomato", "green-chilli-powder": "green_chilli", "onion-powder": "onion", "garlic-powder": "garlic", "ginger-powder": "ginger" };
for (const [slug, v] of Object.entries(wv)) pair(slug, `Whole_Vegetables/veg_closeup/${v}.png`, `Whole_Vegetables/veg_bulk/${v}.png`);

pair("raw-mango-powder-amchur", "fruit powders/aamchurcloseup.png", "fruit powders/aamchurbulk.png");
pair("roasted-edamame", "special/roasted edamame-closeup.png", "special/roasted edamame-bulk.png");
pair("crispy-red-dragon-chips", "special/crispy red dragon chips-closeup.png", "special/crispy red dragon chips-bulk.png");
pair("crispy-pineapple-chips", "special/crispy pineapple chips-closeup.png", "special/crispy pineapple chips-bulk.png");

for (const [slug, [main, sub]] of Object.entries(map)) {
  for (const [file, dest] of [[main, `${slug}-main.webp`], [sub, `${slug}.webp`]]) {
    await sharp(src(file)).webp({ quality: 82 }).toFile(path.join(out, dest));
  }
  console.log("ok", slug);
}
console.log(Object.keys(map).length, "products,", fs.readdirSync(out).length, "files in", out);
