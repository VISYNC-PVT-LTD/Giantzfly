import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import ProductQuoteActions from "@/components/product/ProductQuoteActions";
import QuoteProductLink from "@/components/product/QuoteProductLink";
import { exportMarkets } from "@/data/export-markets";
import { company, SITE_URL } from "@/data/company";
import JsonLd from "@/components/seo/JsonLd";
import { getCategoryMeta } from "@/lib/catalog";
import ProductImageCarousel from "./ProductImageCarousel";
import styles from "./detail.module.css";

export function generateStaticParams() {
  // Generate new published slugs on demand; additions do not require a rebuild.
  return [];
}

export const revalidate = 60;
export const dynamicParams = true;

type Params = { params: Promise<{ category: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) return {};
  const origin = product.productionArea || product.origin;
  const title = `${product.name} Exporter from India${product.grade ? `, ${product.grade}` : ""}`;
  const description = [
    product.shortDescription,
    origin ? `Origin: ${origin}.` : "",
    product.moq ? `MOQ ${product.moq} ${product.moqUnit}.` : "",
    "EXW / FOB / CIF quotations, samples and COA on request.",
  ].filter(Boolean).join(" ").slice(0, 300);
  return {
    title,
    description,
    alternates: { canonical: `/products/${category}/${slug}` },
    openGraph: { title, description, images: [product.image] },
  };
}

export default async function ProductDetailPage({ params }: Params) {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) notFound();

  const relatedProducts = await getRelatedProducts(category, slug);
  const categoryName = getCategoryMeta(category)?.name ?? category.replaceAll("-", " ");
  const productUrl = `${SITE_URL}/products/${category}/${slug}`;
  const absoluteImage = product.image.startsWith("/") ? `${SITE_URL}${product.image}` : product.image;
  const enquiryHref = (request: string) =>
    `/contact?${new URLSearchParams({ product: product.name, request }).toString()}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description || product.shortDescription,
      image: [absoluteImage],
      url: productUrl,
      category: categoryName,
      brand: { "@type": "Brand", name: "Giantzfly" },
      manufacturer: { "@type": "Organization", name: company.legalName, url: SITE_URL },
      countryOfOrigin: { "@type": "Country", name: "India" },
      ...(product.hsCode ? { additionalProperty: [{ "@type": "PropertyValue", name: "HS code", value: product.hsCode }] } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
        { "@type": "ListItem", position: 3, name: categoryName, item: `${SITE_URL}/products/${category}` },
        { "@type": "ListItem", position: 4, name: product.name, item: productUrl },
      ],
    },
  ];

  // Only fields with real data are shown; nothing here is a default number.
  const specRows = [
    { label: "Production area", value: product.productionArea || product.origin },
    { label: "Grade", value: product.grade },
    { label: "Form", value: product.form },
    { label: "Crop season", value: product.cropSeason },
    { label: "Moisture limit", value: product.moistureLimit },
    { label: "Purity", value: product.purity },
    { label: "Size / count", value: product.sizeCount },
    { label: "Monthly supply", value: product.monthlyCapacity },
    { label: "Container loading", value: product.containerLoading },
    { label: "Value addition", value: product.valueAddition },
    { label: "Minimum order", value: product.moqOptions?.length ? product.moqOptions[0] : product.moq ? `${product.moq} ${product.moqUnit}` : "" },
    { label: "Packaging", value: product.packagingOptions.join(", ") },
    { label: "Quantity available", value: product.quantityAvailable },
    { label: "HS code", value: product.hsCode },
    { label: "Shelf life", value: product.shelfLife },
    { label: "Lead time", value: product.leadTime },
    { label: "Incoterms", value: "EXW, FOB, CFR, CIF" },
    { label: "Export port", value: company.exportPort },
    { label: "Registrations", value: product.certifications.join(", ") },
    { label: "Testing", value: "Independent laboratory testing arranged on request, against parameters agreed with the buyer" },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  const tradeTerms = [
    {
      label: "Price",
      value: product.pricePerUnit
        ? `${product.pricePerUnit}. Taxes and transport as applicable.`
        : "Available on request",
    },
    { label: "Shipment terms", value: "EXW / FOB / CIF / CFR" },
    { label: "Documentation", value: "COA, COO, phytosanitary on request, Other Documents provided as per request." },
    { label: "Lead time", value: product.leadTime || "Confirmed at order stage" },
    ...(product.quantityAvailable ? [{ label: "Quantity available", value: product.quantityAvailable }] : []),
    ...(product.hsCode ? [{ label: "HS code", value: product.hsCode }] : []),
    ...(product.shelfLife ? [{ label: "Shelf life", value: product.shelfLife }] : []),
  ];

  const buyerNotes = [
    "Ideal for: Importers, distributors, spice manufacturers, private-label brands and retail buyers.",
    "Buyer specifications: Supply can be tailored to agreed quality and commercial requirements.",
    "Samples: Product samples can be arranged for buyer evaluation before order confirmation.",
    "Pricing: Quotation depends on quantity, specifications, destination and shipment terms.",
    "Order support: Pre-shipment confirmation and coordination available throughout the order process.",
    "MOQ: Flexible based on product specification and packaging requirements.",
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={structuredData} />
      <section className="container">
        <div className={styles.top}>
          <div className={styles.gallery}>
            <ProductImageCarousel
              images={[product.image, product.imageSecondary].filter(
                (src): src is string => Boolean(src),
              )}
              name={product.name}
            />
          </div>

          <div>
            <div className={styles.head}>
              <span className={styles.eyebrow}>
                {product.category.replaceAll("-", " ")}
              </span>
              <h1 className={styles.title}>{product.name}</h1>
              <p className={styles.shortDesc}>{product.shortDescription}</p>
            </div>

            <div className={styles.facts}>
              <div className={styles.fact}>
                <span className={styles.factLabel}>Origin</span>
                <span className={styles.factValue}>{product.origin}</span>
              </div>
              <div className={styles.fact}>
                <span className={styles.factLabel}>Grade</span>
                <span className={styles.factValue}>{product.grade || "On request"}</span>
              </div>
              <div className={styles.fact}>
                <span className={styles.factLabel}>Minimum order</span>
                <span className={styles.factValue}>
                  {product.moqOptions && product.moqOptions.length > 0 ? (
                    <>
                      {product.moqOptions.join(" · ")}
                    </>
                  ) : (
                    <>
                      {product.moq} {product.moqUnit}
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className={styles.terms}>
              {tradeTerms.map((term) => (
                <div key={term.label} className={styles.term}>
                  <span className={styles.termLabel}>{term.label}</span>
                  <span className={styles.termValue}>{term.value}</span>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <ProductQuoteActions product={product} />
            </div>

            <div className={styles.docActions}>
              <Link href={`/products/${product.category}/${product.slug}/spec`} className="btn btn-ghost">Download spec sheet</Link>
              <Link href={enquiryHref("spec")} className="btn btn-ghost">Request specification</Link>
              <Link href={enquiryHref("coa")} className="btn btn-ghost">Request COA</Link>
              <Link href={enquiryHref("sample")} className="btn btn-ghost">Order a sample</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className={styles.blocks}>
          <div className={styles.block}>
            <h2 className={styles.blockHead}>About this product</h2>
            {product.aboutParagraphs && product.aboutParagraphs.length > 0 ? (
              product.aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className={styles.body}>
                  {paragraph}
                </p>
              ))
            ) : (
              <p className={styles.body}>{product.description}</p>
            )}
          </div>

          <div className={styles.block}>
            <h2 className={styles.blockHead}>Specification summary</h2>
            <div className={styles.marketTable} role="table" aria-label={`${product.name} specification`}>
              {specRows.map((row) => (
                <div key={row.label} className={`${styles.marketRow} ${styles.specRow}`} role="row">
                  <strong role="rowheader">{row.label}</strong>
                  <span role="cell">{row.value}</span>
                </div>
              ))}
            </div>
            <p className={styles.body}>
              Numerical limits (moisture, purity, count, residue) are fixed per order in the quotation
              and backed by a laboratory report. <Link href={enquiryHref("spec")}>Ask for the full specification sheet</Link>.
            </p>
          </div>

          <div className={styles.block}>
            <div className={styles.twoCol}>
              <div>
                <h2 className={styles.blockHead}>Packaging options</h2>
                <ul className={styles.list}>
                  {product.packagingOptions.map((pack) => (
                    <li key={pack} className={styles.listItem}>
                      {pack}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <h2 className={styles.blockHead}>Export markets and paperwork</h2>
            <div className={styles.marketTable} role="table" aria-label="Export markets and documents">
              <div className={styles.marketRow} role="row" data-head="true">
                <span role="columnheader">Country</span>
                <span role="columnheader">Why it is easy</span>
                <span role="columnheader">Documents needed</span>
              </div>
              {exportMarkets.map((market) => (
                <div key={market.country} className={styles.marketRow} role="row">
                  <strong role="cell">{market.country}</strong>
                  <span role="cell">{market.whyEasy}</span>
                  <span role="cell">{market.documents}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.block}>
            <h2 className={styles.blockHead}>Trade enquiry guidance</h2>
            <ul className={styles.list}>
              {buyerNotes.map((note) => (
                <li key={note} className={styles.listItem}>
                  {note}
                </li>
              ))}
            </ul>
            <p className={styles.body}>
              Reliable Supply, Flexible Solutions, Buyer-Focused Service
            </p>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="container">
          <div className={styles.relatedSection}>
            <div className={styles.relatedHead}>
              <div>
                <span className={styles.eyebrow}>Related products</span>
                <h2 className={styles.relatedTitle}>
                  Explore more from this category
                </h2>
              </div>

              <Link
                href={`/products/${product.category}`}
                className={styles.textLink}
              >
                View category →
              </Link>
            </div>

            <div className={styles.relatedGrid}>
              {relatedProducts.map((item) => (
                <article key={item.id} className={styles.relatedItem}>
                  <div className={styles.relatedThumb}>
                    <Image
                      src={item.image}
                      unoptimized={item.image.startsWith("https://cdn.sanity.io/")}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                      className={styles.imgCover}
                    />
                  </div>

                  <h3 className={styles.relatedName}>{item.name}</h3>
                  <p className={styles.relatedDesc}>{item.shortDescription}</p>
                  <p className={styles.relatedMeta}>
                    {item.grade} · MOQ {item.moqOptions && item.moqOptions.length > 0 ? item.moqOptions[0] : `${item.moq} ${item.moqUnit}`}
                  </p>

                  <div className={styles.relatedLinks}>
                    <Link
                      href={`/products/${item.category}/${item.slug}`}
                      className={styles.textLink}
                    >
                      View product →
                    </Link>
                    <QuoteProductLink product={item} className={styles.textLink} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
