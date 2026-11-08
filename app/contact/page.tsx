"use client";
import Link from "next/link";
import { Building2, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { company, registeredOfficeLine } from "@/data/company";
import EnquiryForm from "@/components/sections/EnquiryForm";
import { useContactSettings } from "@/context/ContactSettingsContext";
import styles from "./contact.module.css";
export default function ContactPage() {
  const settings = useContactSettings();
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroArt}>
          <img
            src="/assets/illustrations/contact-brief.svg"
            alt="Trade enquiry brief illustration"
          />
        </div>
        <div className="container">
          <p className={styles.kicker}>Trade desk / global sourcing</p>
          <h1>
            Tell us what you’re
            <br />
            <em>looking to source.</em>
          </h1>
          <p>
            Share your product, grade, quantity, destination and packaging
            requirements. We’ll get back to you with the right sourcing and
            supply options.
          </p>
        </div>
      </section>
      <section className={styles.formSection}>
        <div className="container">
          <div className={styles.grid}>
            <aside>
              <p className={styles.kicker}>How it works</p>
              <h2>Enquiry, specification, sample, quotation, shipment.</h2>
              <ol>
                {[
                  "Send product, quantity and destination",
                  "We confirm grade and specification",
                  "Sample and COA on request",
                  "Written EXW, FOB or CIF quotation",
                  "Inspection, documents and shipment",
                ].map((x, i) => (
                  <li key={x}>
                    <span>0{i + 1}</span>
                    {x}
                  </li>
                ))}
              </ol>
              <div className={styles.contactCards}>
                <a href={settings.emailHref}>
                  <Mail />
                  <span>Email</span>
                  <strong>{settings.contactEmail}</strong>
                </a>
                <a href={settings.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  <span>Phone / WhatsApp</span>
                  <strong>{settings.contactPhone}</strong>
                </a>
                <div>
                  <MapPin />
                  <span>Trade desk</span>
                  <strong>{settings.origin}</strong>
                </div>
                <div>
                  <Clock />
                  <span>Response time</span>
                  <strong>Within one business day</strong>
                </div>
                <div className={styles.wideCard}>
                  <Building2 />
                  <span>Registered office</span>
                  <strong>
                    {company.legalName}, {registeredOfficeLine}. IEC ABEFG7021J · GSTIN 27ABEFG7021J1ZE.{" "}
                    <Link href="/certifications">Verify registrations</Link>
                  </strong>
                </div>
              </div>
            </aside>
            <div className={styles.formWrap}>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
