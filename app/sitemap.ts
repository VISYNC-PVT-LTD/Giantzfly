import type { MetadataRoute } from "next";
import { categories, getProducts } from "@/lib/catalog";
import { SITE_URL } from "@/data/company";

export const revalidate = 3600;

const STATIC_PATHS = [
  "", "/products", "/certifications", "/contact", "/about", "/about/director",
  "/about/mission", "/about/vision", "/services", "/services/packaging-consultancy", "/services/packaging-material-exports",
  "/services/private-label", "/services/sustainable-packaging", "/packaging", "/privacy-policy", "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    ...STATIC_PATHS.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...categories.map((category) => ({
      url: `${SITE_URL}/products/${category.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${SITE_URL}/products/${product.category}/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
