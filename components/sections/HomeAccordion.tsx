"use client";

import { useState, type KeyboardEvent } from "react";
import styles from "./HomeAccordion.module.css";

const ABOUT_INTRO = [
  "Giantzfly Exim LLP is an India-based export, import, sourcing and supply company focused on connecting quality Indian products with markets across the globe.",
  "Our core export lines are Indian spices, sprouted atta, dehydrated fruits and vegetables, fruit powders and makhana, supplied to buyer specification with private-label packaging and EXW, FOB or CIF quotations. Fresh produce, dehydrated products, personal care and packaging are additional sourcing capabilities offered on request.",
  "Our approach combines reliable sourcing, quality control, responsible packaging, competitive pricing and efficient supply-chain coordination to create dependable solutions for international buyers.",
  "We believe international trade is not simply about moving products from one country to another. It is about building trust, consistency and long-term business relationships.",
];

const ABOUT_SUBSECTIONS = [
  {
    id: "who-we-are",
    title: "Who We Are",
    paragraphs: [
      "Giantzfly Exim LLP was established with a vision to build a professionally managed Indian export business that delivers quality products and dependable international trade solutions.",
      "We collaborate with manufacturers, processors, farmers, suppliers, packaging partners and other stakeholders to develop reliable supply channels for buyers in international markets.",
      "From product sourcing and supplier coordination to quality requirements, packaging and export documentation, we aim to provide a streamlined experience for our customers.",
    ],
  },
  {
    id: "what-we-do",
    title: "What We Do",
    paragraphs: [],
    categories: [
      {
        title: "Core line: Spices & Food Ingredients",
        intro: "We offer a growing range of Indian spices and food ingredients, including:",
        items: ["Turmeric", "Black Pepper", "Green Cardamom", "Coriander", "Cumin", "Ginger", "Red Chilli", "Mustard", "Other whole spices and processed ingredients"],
        note: "We work with qualified suppliers to support buyer-specific requirements for specifications, packaging and quantities.",
      },
      {
        title: "Core line: Makhana & Dry Fruits",
        intro: "Our sourcing portfolio includes selected dry fruits and dried food products such as:",
        items: ["Cashews", "Raisins", "Dates", "Makhana", "Coconut products", "Other dried fruits and food ingredients"],
        note: "We focus on consistent sourcing, suitable packaging and export-ready supply.",
      },
      {
        title: "Additional sourcing: Fresh Produce",
        intro: "We source and supply selected agricultural products and fresh produce from India, including products such as:",
        items: ["Onion", "Coconut", "Ginger", "Turmeric", "Pumpkin", "Elephant Foot Yam", "Other seasonal agricultural products"],
        note: "Our objective is to connect international buyers with dependable Indian sourcing partners while maintaining product quality and appropriate export packaging.",
      },
      {
        title: "Additional sourcing: Herbal & Personal Care",
        lead: "We are developing a portfolio of herbal, wellness, cosmetic and personal-care products designed for domestic and international markets.",
        intro: "Our capabilities include sourcing and developing products such as:",
        items: ["Herbal powders", "Moringa products", "Natural wellness products", "Face wash", "Body lotion", "Skincare products", "Personal-care products"],
        note: "We also explore private-label and customized product development opportunities for selected markets.",
      },
      {
        title: "Additional sourcing: Packaging",
        lead: "Packaging is an important part of our business ecosystem.",
        intro: "Through our packaging-focused capabilities, we support businesses with:",
        items: ["Printed packaging", "Plain packaging", "Corrugated boxes", "Cartons", "Labels", "Flexible packaging", "Product packaging development", "Packaging sourcing", "Packaging cost optimization"],
        note: "Our objective is to help businesses achieve packaging that is functional, attractive, cost-effective and suitable for the intended market.",
      },
    ],
  },
  {
    id: "business-approach",
    title: "Our Business Approach",
    paragraphs: [
      "Source Better. Trade Smarter. Grow Globally.",
      "We continuously work to identify high-quality products, capable suppliers and new market opportunities while maintaining a strong focus on transparency, quality and customer satisfaction.",
    ],
  },
];

export default function HomeAccordion() {
  const [openSub, setOpenSub] = useState<string>("who-we-are");
  const active = ABOUT_SUBSECTIONS.find((s) => s.id === openSub) ?? ABOUT_SUBSECTIONS[0];

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = ABOUT_SUBSECTIONS.length - 1;
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i === last ? 0 : i + 1) : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i === 0 ? last : i - 1) : -1;
    if (next < 0) return;
    e.preventDefault();
    setOpenSub(ABOUT_SUBSECTIONS[next].id);
    document.getElementById(`${ABOUT_SUBSECTIONS[next].id}-tab`)?.focus();
  }

  return (
    <>
      {/* ---------------- 1. About Us ---------------- */}
      <section className={styles.section} aria-labelledby="about-us-heading">
        <div className={`container-fluid ${styles.inner}`}>
          <div className={styles.head}>
            <span className={styles.eyebrow}>About Us</span>
            <h2 id="about-us-heading" className={styles.heading}>
              Giantzfly Exim LLP
            </h2>
            {ABOUT_INTRO.map((p) => (
              <p key={p} className={styles.lead}>
                {p}
              </p>
            ))}
          </div>

          <div className={styles.tabs} role="tablist" aria-label="About Giantzfly">
            {ABOUT_SUBSECTIONS.map((sub, i) => {
              const isActive = active.id === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  id={`${sub.id}-tab`}
                  aria-selected={isActive}
                  aria-controls={`${sub.id}-panel`}
                  tabIndex={isActive ? 0 : -1}
                  className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                  onClick={() => setOpenSub(sub.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  <span className={styles.tabNum}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.tabTitle}>{sub.title}</span>
                </button>
              );
            })}
          </div>

          {/* All panels share one grid cell, so the box keeps the tallest
              panel's height and switching tabs never moves the page. */}
          <div className={styles.panelStack}>
            {ABOUT_SUBSECTIONS.map((sub) => {
              const isActive = active.id === sub.id;
              return (
                <div
                  key={sub.id}
                  role="tabpanel"
                  id={`${sub.id}-panel`}
                  aria-labelledby={`${sub.id}-tab`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={`${styles.panel} ${isActive ? styles.panelActive : ""}`}
                >
                  {sub.id === "who-we-are" && (
                    <div className={styles.lineList}>
                      {sub.paragraphs.map((p) => (
                        <p key={p} className={`${styles.lineRow} ${styles.copyRow}`}>
                          {p}
                        </p>
                      ))}
                    </div>
                  )}

                  {sub.id === "business-approach" && (
                    <div className={styles.approach}>
                      <p className={styles.tagline}>{sub.paragraphs[0]}</p>
                      <p className={styles.subCopy}>{sub.paragraphs[1]}</p>
                    </div>
                  )}

                  {sub.categories && (
                    <dl className={styles.lineList}>
                      {sub.categories.map((c) => (
                        <div key={c.title} className={styles.lineRow}>
                          <dt className={styles.lineTitle}>{c.title}</dt>
                          <dd className={styles.lineItems}>{c.items.join(", ")}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- 2. Our Core Values ---------------- */}
      {/* <section className={styles.sectionAlt} aria-labelledby="core-values-heading">
        <div className="container-fluid">
          <div className={styles.head}>
            <span className={styles.eyebrow}>02 Our Core Values</span>
            <h2 id="core-values-heading" className={styles.heading}>
              What every shipment is built on.
            </h2>
          </div>
          <ul className={styles.plainList}>
            {VALUES.map((v, i) => (
              <li key={v} className={styles.plainListItem}>
                <span className={styles.plainNum}>{String(i + 1).padStart(2, "0")}</span>
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section> */}

      {/* ---------------- 3. Why Choose Giantzfly ---------------- */}
      {/* <section className={styles.section} aria-labelledby="why-choose-heading">
        <div className="container-fluid">
          <div className={styles.head}>
            <span className={styles.eyebrow}>03 Why Giantzfly</span>
            <h2 id="why-choose-heading" className={styles.heading}>
              Why Choose Giantzfly Exim LLP?
            </h2>
          </div>
          <ul className={styles.plainList}>
            {REASONS.map((r, i) => (
              <li key={r} className={styles.plainListItem}>
                <span className={styles.plainNum}>{String(i + 1).padStart(2, "0")}</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section> */}

    </>
  );
}
