import type { Metadata } from "next";
import Link from "next/link";
import Certifications from "@/components/sections/Certifications";
import JsonLd from "@/components/seo/JsonLd";
import { getPublicCertificates } from "@/lib/certificates";
import { buyerResources } from "@/data/buyer-resources";
import { company, registeredOfficeLine, registrations, SITE_URL } from "@/data/company";
import styles from "./certifications.module.css";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Certifications & Compliance",
  description:
    "Registration numbers for Giantzfly Exim LLP: IEC, FSSAI Central Licence, Spices Board, GSTIN and Udyam, with links to verify each one on the issuing government portal.",
  alternates: { canonical: "/certifications" },
};

const QUALITY_STEPS = [
  {
    title: "Specification agreed in writing",
    text: "Grade, moisture, purity, size or count, packing and labelling are fixed in the quotation before any order is confirmed.",
  },
  {
    title: "Sample before order",
    text: "A pre-shipment sample can be sent for buyer approval. Approved samples are retained as the reference for the lot.",
  },
  {
    title: "Laboratory testing on request",
    text: "On request, samples from the lot are tested at an independent laboratory against parameters agreed with the buyer. The report is shared before dispatch.",
  },
  {
    title: "Pre-shipment inspection",
    text: "Packed goods are checked against the agreed specification and packing list before stuffing. Third-party inspection agencies can be appointed at the buyer's request.",
  },
  {
    title: "Export documentation",
    text: "Commercial invoice, packing list, certificate of origin, phytosanitary certificate where applicable, and the laboratory report are prepared for each shipment.",
  },
];

export default async function CertificationsPage() {
  const certificates = await getPublicCertificates();

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Certifications & Compliance", item: `${SITE_URL}/certifications` },
    ],
  };

  return (
    <main>
      <JsonLd data={breadcrumb} />
      <section className={`page-hero ${styles.hero}`}>
        <div className="container">
          <span className="eyebrow">Certifications &amp; compliance</span>
          <h1 className={styles.title}>Registrations you can verify yourself.</h1>
          <p className={styles.lead}>
            Every number below is printed on a government-issued certificate held by{" "}
            {company.legalName}. Use the links to check each one on the issuing
            authority&apos;s own portal.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className={styles.heading}>Company identity</h2>
          <dl className={styles.identity}>
            <div>
              <dt>Legal name</dt>
              <dd>{company.legalName}</dd>
            </div>
            <div>
              <dt>Constitution</dt>
              <dd>{company.constitution}, incorporated 22 May 2026</dd>
            </div>
            <div>
              <dt>Registered office</dt>
              <dd>{registeredOfficeLine}</dd>
            </div>
            <div>
              <dt>Partners</dt>
              <dd>{company.partners.join(", ")}</dd>
            </div>
          </dl>

          <h2 className={styles.heading}>Registration numbers</h2>
          <div className={styles.table} role="table" aria-label="Registrations">
            <div className={styles.row} role="row" data-head="true">
              <span role="columnheader">Registration</span>
              <span role="columnheader">Number</span>
              <span role="columnheader">Status</span>
              <span role="columnheader">Verify</span>
            </div>
            {registrations.map((r) => (
              <div key={r.id} className={styles.row} role="row">
                <span role="cell">
                  <strong>{r.name}</strong>
                  <span className={styles.sub}>{r.authority}</span>
                </span>
                <span role="cell" className={styles.number}>{r.number}</span>
                <span role="cell">{r.detail}</span>
                <span role="cell">
                  {r.verifyUrl ? (
                    <a href={r.verifyUrl} target="_blank" rel="noopener noreferrer">
                      {r.verifyHint ?? "Official portal"} ↗
                    </a>
                  ) : (
                    "Copy available on request"
                  )}
                </span>
              </div>
            ))}
          </div>
          <p className={styles.note}>
            We do not currently hold APEDA registration or organic (USDA NOP / EU)
            certification. If your market requires one of these, tell us in your enquiry
            and we will confirm what can be supplied through certified processing partners.
          </p>
        </div>
      </section>

      <Certifications certificates={certificates} />

      <section className="section">
        <div className="container">
          <h2 className={styles.heading}>Quality and inspection process</h2>
          <ol className={styles.steps}>
            {QUALITY_STEPS.map((step, i) => (
              <li key={step.title}>
                <span className={styles.stepNo}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <h2 className={styles.heading}>Buyer resources</h2>
          <ul className={styles.resources}>
            {buyerResources.map((r) => (
              <li key={r.title} className={styles.resource}>
                <strong>{r.title}</strong>
                <p>{r.description}</p>
                {r.href ? (
                  <a href={r.href} download>Download PDF ↓</a>
                ) : (
                  <span className={styles.soon}>Coming soon</span>
                )}
              </li>
            ))}
          </ul>

          <div className={styles.cta}>
            <p>Need a COA, specification sheet or certificate copy for your compliance team?</p>
            <Link href="/contact?request=coa" className="btn btn-primary">
              Request documents
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
