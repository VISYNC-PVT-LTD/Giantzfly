import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { categories, getProductsPage } from "@/lib/catalog";
import styles from "./products.module.css";

const PAGE_SIZE = 24;

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Indian Food Ingredients for Export | Giantzfly",
  description:
    "Source export-ready Indian spices, produce, dried fruits and specialty flours. Review product origin, grades, minimum order quantities and packaging options.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string | string[]; page?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = (Array.isArray(params.search) ? params.search[0] : params.search)?.trim() || "";
  const requestedPage = Number(Array.isArray(params.page) ? params.page[0] : params.page) || 1;
  const pageData = await getProductsPage(
    Math.max(1, Math.floor(requestedPage)), PAGE_SIZE, query,
  );
  const pageCount = Math.max(1, Math.ceil(pageData.total / PAGE_SIZE));
  return (
    <main className={styles.catalog}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.kicker}>
            {pageData.total} products across {categories.length} categories
          </p>
          <h1>
            Indian food ingredients
            <br />
            for global buyers.
          </h1>
          <p>
            Browse export-ready spices, produce, dried fruits and specialty flours.
            Compare origin, grade, minimum order quantities and packaging options
            for your market.
          </p>
        </div>
      </section>
      <section className={styles.categorySection}>
        <div className="container">
          <div className={styles.categories}>
            {categories.map((c) => (
              <Link href={`/products/${c.slug}`} key={c.slug}>
                <img src={c.image} alt="" />
                <div>
                  <h2>{c.name}</h2>
                  <p>{c.description}</p>
                  <div className={styles.categoryTags}>
                    {c.highlights.map((name) => (
                      <span key={name} className={styles.categoryTag}>
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
                <span className={styles.categoryCta}>
                  View products <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.products}>
        <div className="container">
          <div className={styles.filterBar}>
            <span>{query ? `Products matching “${query}”` : "Browse export products"}</span>
            <span>{pageData.total} products | EXW, FOB or CIF terms</span>
          </div>
          <div className={styles.productGrid}>
            {pageData.products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {pageData.total > 0 && pageCount > 1 && (
            <nav className={styles.pagination} aria-label="Product pages">
              {pageData.page > 1 && (
                <Link href={pageHref(pageData.page - 1, query)} rel="prev">Previous</Link>
              )}
              <span>Page {pageData.page} of {pageCount}</span>
              {pageData.page < pageCount && (
                <Link href={pageHref(pageData.page + 1, query)} rel="next">Next</Link>
              )}
            </nav>
          )}
          {pageData.total === 0 && (
            <p role="status">
              {query ? "No products match your search." : "No products are currently published."}{" "}
              <Link href={query ? "/products" : "/contact"}>
                {query ? "View all products" : "Contact us about your requirements"}
              </Link>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

function pageHref(page: number, query: string) {
  const params = new URLSearchParams({ page: String(page) });
  if (query) params.set("search", query);
  return `/products?${params.toString()}`;
}
