import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/catalog";
import { company, registeredOfficeLine, registrations } from "@/data/company";
import PrintButton from "@/components/product/PrintButton";

export const revalidate = 60;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

type Params = { params: Promise<{ category: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) return {};
  return {
    title: `${product.name} specification sheet`,
    robots: { index: false, follow: true },
    alternates: { canonical: `/products/${category}/${slug}` },
  };
}

const AGREED = "Agreed per order in the quotation";

export default async function SpecSheetPage({ params }: Params) {
  const { category, slug } = await params;
  const product = await getProductBySlug(category, slug);
  if (!product) notFound();

  const rows: [string, string][] = [
    ["Product", product.name],
    ["Category", product.category.replaceAll("-", " ")],
    ["Form", product.form ?? "As per product name"],
    ["Production area", product.productionArea || product.origin],
    ["Grade", product.grade || AGREED],
    ["Crop season", product.cropSeason ?? AGREED],
    ["Moisture limit", product.moistureLimit ?? AGREED],
    ["Purity", product.purity ?? AGREED],
    ["Size / count", product.sizeCount ?? AGREED],
    ["Shelf life", product.shelfLife ?? "Stated on the label and COA of each batch"],
    ["Microbiological and residue testing", "Independent laboratory testing arranged on request, against parameters agreed with the buyer"],
    ["Packaging", product.packagingOptions.join("; ")],
    ["Minimum order", product.moqOptions?.[0] ?? `${product.moq} ${product.moqUnit}`],
    ["Monthly supply", product.monthlyCapacity ?? AGREED],
    ["Lead time", product.leadTime ?? "Confirmed at order stage"],
    ["Container loading", product.containerLoading ?? AGREED],
    ["Incoterms", "EXW, FOB, CFR, CIF"],
    ["Export port", company.exportPort],
    ["Indicative price", product.pricePerUnit ? `${product.pricePerUnit}. Taxes and transport as applicable.` : "On request"],
  ];

  return (
    <main className="container" style={{ maxWidth: 820, padding: "40px 16px 64px" }}>
      <div className="no-print" style={{ marginBottom: 24 }}>
        <PrintButton />
      </div>
      <h1 style={{ fontSize: 28, marginBottom: 4 }}>{product.name}: specification sheet</h1>
      <p style={{ marginBottom: 24 }}>
        {company.legalName} · {registeredOfficeLine}
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} style={{ borderBottom: "1px solid #ddd" }}>
              <th style={{ textAlign: "left", padding: "8px 12px 8px 0", width: "34%", verticalAlign: "top" }}>{label}</th>
              <td style={{ padding: "8px 0" }}>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ marginTop: 24, fontSize: 13 }}>
        Numerical limits are confirmed in the written quotation and backed by a laboratory report.
        This sheet is not a binding offer. {registrations.map((r) => `${r.name.split(" (")[0]}: ${r.number}`).slice(0, 4).join(" · ")}
      </p>
      <style>{`@media print { .no-print, header, footer, nav { display: none !important; } }`}</style>
    </main>
  );
}
