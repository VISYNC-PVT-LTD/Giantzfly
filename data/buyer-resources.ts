/**
 * Downloadable buyer documents. Placeholders until real files exist:
 * put the PDF in public/downloads/ and set `href` (e.g. "/downloads/catalogue.pdf").
 * An entry with href: null renders as "Coming soon".
 */
export type BuyerResource = { title: string; description: string; href: string | null };

export const buyerResources: BuyerResource[] = [
  { title: "Company profile", description: "Who we are, registrations, sourcing regions and partners.", href: null },
  { title: "Product catalogue", description: "Full export range with grades, MOQ and packaging.", href: null },
  { title: "Specification sheets", description: "Per-product grade, moisture, purity and packing details.", href: null },
  { title: "Sample certificate of analysis", description: "Anonymised laboratory report from a past lot.", href: null },
  { title: "Packaging options guide", description: "Bulk, retail and private-label pack formats.", href: null },
  { title: "Export documentation checklist", description: "Documents supplied with each shipment, by market.", href: null },
];
