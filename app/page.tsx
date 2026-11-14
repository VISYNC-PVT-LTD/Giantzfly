import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";


import Certifications from "@/components/sections/Certifications";
import WorldMap from "@/components/sections/WorldMap";
import HomeAccordion from "@/components/sections/HomeAccordion";
import BusinessProcess from "@/components/sections/BusinessProcess";
// import ProofRoom from "@/app/components/home/ProofRoom";
import FinalCTA from "@/components/sections/FinalCTA";
import { getPublicCertificates } from "@/lib/certificates";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const certificates = await getPublicCertificates();

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroMedia} aria-hidden="true">
          <img src="/assets/hero.webp" alt="" fetchPriority="high" />
        </div>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>
              <Globe2 size={15} strokeWidth={2} aria-hidden="true" />
              Spices · Sprouted Atta · Dehydrated Fruits · Makhana
            </p>
            <h1 className={styles.heroTitle}>
              <span>From Indian Origins</span>
              <span className={styles.heroAccent}>to Global Markets.</span>
            </h1>
            <p className={styles.heroText}>
              Export-ready Indian spices, sprouted atta, dehydrated fruits and
              vegetables, fruit powders and makhana for importers, distributors,
              supermarket buyers and sourcing teams. Supplied to your
              specification, with private-label packaging, pre-shipment quality
              checks and EXW, FOB or CIF quotations.
            </p>
            <div className={styles.heroActions}>
              <Link href="/products" className={styles.heroPrimary}>
                Explore Catalog <ArrowUpRight size={18} strokeWidth={2} />
              </Link>
              <Link href="/contact" className={styles.heroSecondary}>
                Request a Quote
              </Link>
            </div>
            <ul className={styles.heroTrust} aria-label="Registrations and service">
              <li>FSSAI Central Licence</li>
              <li>Spices Board registered exporter</li>
              <li>IEC ABEFG7021J</li>
              <li>Reply within one business day</li>
            </ul>
          </div>
        </div>
      </section>
      <HomeAccordion />
      <Certifications certificates={certificates} />
      <WorldMap />
      {/* <ProofRoom /> */}
      <BusinessProcess />
      <FinalCTA />
    </>
  );
}
