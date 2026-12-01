import type { Product, ProductCategory } from "@/types";
import { exportMarketNames } from "./export-markets";

/**
 * Product lines supplied by the Giantzfly team (October 2026).
 * No prices are stored or published: buyers enquire for a quotation.
 * Minimum pack 50 g. Minimum order 2 kg per product.
 */
export const MIN_PACK = "50 g";
export const MIN_ORDER = { moq: "2", moqUnit: "kg" } as const;

type Row = {
  name: string;
  slug?: string;
  /** Short product form shown in the grade column, e.g. "Slices". */
  form?: string;
  image?: string;
  /** No product photo yet: fall back to the category image. */
  noImage?: boolean;
  badge?: string;
  /** Major production area in India. */
  area: string;
  /** Fixed id, for rows moved between groups. */
  id?: string;
};

type Group = {
  category: ProductCategory;
  idPrefix: string;
  /** First sequence number, to continue after products already in the catalogue. */
  start?: number;
  form: string;
  blurb: (name: string, form: string) => string;
  tags: string[];
  packagingOptions: string[];
  rows: Row[];
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const PACKS = [
  "50 g minimum pack",
  "Retail and bulk pack sizes",
  "Custom branded packs",
];

const groups: Group[] = [
  {
    category: "sprouted-atta",
    idPrefix: "sa",
    form: "Sprouted flour",
    blurb: (name) =>
      `${name}, milled from sprouted grain for a softer taste and easier digestion. Supplied by weight in food-grade packs.`,
    tags: ["sprouted atta", "sprouted flour", "wholegrain"],
    packagingOptions: PACKS,
    rows: [
      { name: "Sprouted Jowar Atta", area: "Solapur & Ahmednagar, Maharashtra" },
      { name: "Sprouted Ragi Atta", area: "Karnataka & Nashik, Maharashtra" },
      { name: "Sprouted Rajgira Atta", area: "Gujarat & Rajasthan" },
      { name: "Sprouted Bajra Atta", area: "Rajasthan & Maharashtra" },
      { name: "Sprouted Wheat Atta", area: "Madhya Pradesh & Punjab" },
      { name: "Sprouted Chickpea Atta", area: "Madhya Pradesh & Maharashtra" },
      { name: "Sprouted Moong Atta", area: "Rajasthan & Maharashtra" },
      { name: "Sprouted Masoor Atta", area: "Madhya Pradesh & Uttar Pradesh" },
      { name: "Sprouted Matki Atta", area: "Rajasthan & Maharashtra" },
    ],
  },
  {
    category: "dehydrated-fruits",
    idPrefix: "dfr",
    form: "Dehydrated",
    blurb: (name) =>
      `${name}, dehydrated to keep colour and flavour. Used for snacking, breakfast mixes, tea blends and bakery.`,
    tags: ["dehydrated fruit", "dried fruit"],
    packagingOptions: PACKS,
    rows: [
      { name: "Orange Slices", form: "Slices", area: "Nagpur, Maharashtra" },
      { name: "Apple Slices", form: "Slices", area: "Himachal Pradesh & Kashmir" },
      { name: "Pineapple Slices", form: "Slices", area: "Kerala & North East India" },
      { name: "Alphonso Mango Slices", form: "Slices", area: "Ratnagiri & Devgad, Maharashtra" },
      { name: "Strawberry Slices", form: "Slices", area: "Mahabaleshwar, Maharashtra" },
      { name: "Golden Kiwi Slices", form: "Slices", area: "Imported fruit, processed in India" },
      { name: "Chikoo Slices", form: "Slices", area: "Dahanu & Gholvad, Maharashtra" },
      { name: "Red Dragon Slices", form: "Slices", area: "Maharashtra & Gujarat" },
      { name: "Blueberry Whole", form: "Whole", area: "Imported fruit, processed in India" },
      { name: "Black Jamun", form: "Whole", area: "Maharashtra & Gujarat" },
    ],
  },
  {
    category: "fruit-powders",
    idPrefix: "fp",
    form: "Fine powder",
    blurb: (name) =>
      `${name}, spray or shade dried and finely milled. Suited to beverages, supplements, baby food, bakery and flavouring.`,
    tags: ["fruit powder", "natural powder"],
    packagingOptions: PACKS,
    rows: [
      { name: "Raw Mango Powder (Amchur)", slug: "raw-mango-powder-amchur", area: "Uttar Pradesh & Madhya Pradesh" },
      { name: "Blueberry Powder", area: "Imported fruit, processed in India" },
      { name: "Acai Berry Powder", area: "Imported fruit, processed in India" },
      { name: "Strawberry Powder", area: "Mahabaleshwar, Maharashtra" },
      { name: "Chikoo Powder", area: "Dahanu & Gholvad, Maharashtra" },
      { name: "Alphonso Mango Powder", area: "Ratnagiri & Devgad, Maharashtra" },
      { name: "Raw Banana Powder", area: "Jalgaon, Maharashtra" },
      { name: "Ripe Banana Powder", area: "Jalgaon, Maharashtra" },
      { name: "Orange Peel Powder", area: "Nagpur, Maharashtra" },
      { name: "Black Jamun Powder", area: "Maharashtra & Gujarat" },
      { name: "Pink Guava Powder", area: "Uttar Pradesh & Maharashtra" },
      { name: "Red Dragon Powder", area: "Maharashtra & Gujarat" },
    ],
  },
  {
    category: "powder-spices",
    idPrefix: "ps",
    start: 12,
    form: "Fine powder",
    blurb: (name) =>
      `${name}, dehydrated and finely milled. Suited to seasoning blends, soups, sauces and ready meals.`,
    tags: ["vegetable powder", "dehydrated powder"],
    packagingOptions: PACKS,
    rows: [
      { name: "Tomato Powder", area: "Nashik & Narayangaon, Maharashtra" },
      { name: "Green Chilli Powder", area: "Maharashtra & Andhra Pradesh" },
    ],
  },
  {
    category: "dehydrated-vegetables",
    idPrefix: "dv",
    form: "Dehydrated",
    blurb: (name) =>
      `${name}, dehydrated for long shelf life and quick rehydration. Used in snacks, instant meals, pickles and teas.`,
    tags: ["dehydrated vegetable", "dried vegetable"],
    packagingOptions: PACKS,
    rows: [
      { name: "Karela Slices", form: "Slices", area: "Maharashtra & Gujarat" },
      { name: "Bhindi Cuts", form: "Cuts", area: "Gujarat & Maharashtra" },
      { name: "Amla Shreds", form: "Shreds", area: "Pratapgarh, Uttar Pradesh" },
      { name: "Lemon Slices", form: "Slices", area: "Ahmednagar & Akola, Maharashtra" },
      { name: "Tomato Slices", form: "Slices", area: "Nashik & Narayangaon, Maharashtra" },
      { name: "Cherry Tomato Cuts", form: "Cuts", area: "Pune & Nashik, Maharashtra" },
      // Kept as ps-11 so the existing CMS document is reused after the move.
      { name: "Beetroot Powder", form: "Fine powder", id: "ps-11", area: "Pune & Nashik, Maharashtra" },
    ],
  },
  {
    category: "makhana",
    idPrefix: "mk",
    start: 3,
    form: "Ready to eat",
    blurb: (name) =>
      `${name}, a ready-to-eat snack line for retail, gifting and private label packs.`,
    tags: ["snack", "ready to eat"],
    packagingOptions: PACKS,
    rows: [
      { name: "Roasted Edamame", badge: "Snack", area: "Processed in Maharashtra" },
      { name: "Crispy Red Dragon Chips", badge: "Snack", area: "Maharashtra & Gujarat" },
      { name: "Crispy Pineapple Chips", badge: "Snack", area: "Kerala & North East India" },
    ],
  },
];

export const priceListProducts: Product[] = groups.flatMap((group) =>
  group.rows.map((row, index) => {
    const form = row.form ?? group.form;
    const slug = row.slug ?? slugify(row.name);
    return {
      id: row.id ?? `${group.idPrefix}-${String(index + (group.start ?? 1)).padStart(2, "0")}`,
      slug,
      name: row.name,
      category: group.category,
      origin: row.area,
      productionArea: row.area,
      grade: "Export grade",
      shortDescription: group.blurb(row.name, form),
      description: group.blurb(row.name, form),
      packagingOptions: group.packagingOptions,
      moq: MIN_ORDER.moq,
      moqUnit: MIN_ORDER.moqUnit,
      certifications: ["FSSAI"],
      tags: [row.name.toLowerCase(), ...group.tags],
      exportMarkets: exportMarketNames,
      featured: false,
      ...(row.noImage
        ? { image: row.image ?? `/assets/categories/${group.category}.png` }
        : { image: row.image ?? `/products/${slug}-main.webp`, imageSecondary: `/products/${slug}.webp` }),
      badge: row.badge,
      form,
      valueAddition: "Private label and custom pack sizes",
    } as Product;
  }),
);
