import { cache } from "react";
import { categories, products as localProducts } from "@/data/products";
import { getSanityClient } from "@/sanity/lib/client";
import { allProductsQuery, productsPageCountQuery, productsPageQuery } from "@/sanity/lib/queries";
import { loadCatalog, normalizeCatalog, searchProducts } from "./catalog-normalize.mjs";

export type CatalogProduct = Awaited<ReturnType<typeof loadCatalog>>["products"][number];

export type CatalogResult = {
  products: CatalogProduct[];
  source: "sanity" | "unconfigured" | "unavailable";
};

// React cache deduplicates reads within a render. Next fetch revalidates across requests.
export const getCatalog = cache(async (): Promise<CatalogResult> => {
  const client = getSanityClient();
  // A successful CMS response is authoritative, including an empty array.
  return loadCatalog(client ? () => client.fetch<unknown>(allProductsQuery, {}, {
    next: { revalidate: 60, tags: ["products"] },
  }) : null, localProducts);
});

export async function getProducts() {
  return (await getCatalog()).products;
}

export async function getProductsPage(page: number, pageSize: number, query: string) {
  const client = getSanityClient();
  const search = query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((term) => `*${term.replace(/[*!]/g, "")}*`)
    .join(" ");

  if (client) {
    try {
      const total = await client.fetch<number>(productsPageCountQuery, { search }, {
        next: { revalidate: 60, tags: ["products"] },
      });
      const pageCount = Math.max(1, Math.ceil(total / pageSize));
      const currentPage = Math.min(page, pageCount);
      const documents = await client.fetch<unknown>(productsPageQuery, {
        search,
        start: (currentPage - 1) * pageSize,
        end: currentPage * pageSize,
      }, { next: { revalidate: 60, tags: ["products"] } });
      return { products: normalizeCatalog(documents), total, page: currentPage, source: "sanity" as const };
    } catch {
      // A failed CMS read falls back to the bundled catalog below.
    }
  }

  const products = searchProducts(localProducts, query);
  const pageCount = Math.max(1, Math.ceil(products.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  return { products: products.slice(start, start + pageSize), total: products.length, page: currentPage, source: "local" as const };
}

export async function getProductsByCategory(category: string) {
  return (await getProducts()).filter((product) => product.category === category);
}

export async function getProductBySlug(category: string, slug: string) {
  return (await getProducts()).find(
    (product) => product.category === category && product.slug === slug,
  );
}

export async function getRelatedProducts(category: string, slug: string, limit = 3) {
  return (await getProductsByCategory(category))
    .filter((product) => product.slug !== slug).slice(0, limit);
}

export function getCategoryMeta(category: string) {
  return categories.find((item) => item.slug === category);
}

export { categories };
export { searchProducts } from "./catalog-normalize.mjs";
