import type { Metadata } from "next";
import "./globals.css";

import { QuoteCartProvider } from "@/context/QuoteCartContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ContactSettingsProvider } from "@/context/ContactSettingsContext";
import { getProducts } from "@/lib/catalog";
import { getSiteSettings } from "@/lib/settings";
import JsonLd from "@/components/seo/JsonLd";
import Analytics from "@/components/analytics/Analytics";
import { company, SITE_URL } from "@/data/company";

export const revalidate = 60;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Indian Spices, Sprouted Atta, Dehydrated Fruits & Makhana Exporter | Giantzfly Exim LLP",
    template: "%s | Giantzfly Exim LLP",
  },
  description:
    "Giantzfly Exim LLP exports Indian spices, sprouted atta, dehydrated fruits and vegetables, fruit powders and makhana to B2B buyers. FSSAI Central Licence, Spices Board registered, private label, EXW / FOB / CIF quotations.",
  openGraph: {
    type: "website",
    siteName: "Giantzfly Exim LLP",
    locale: "en_US",
    images: ["/assets/hero.webp"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [products, settings] = await Promise.all([getProducts(), getSiteSettings()]);
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.jpeg`,
    email: settings.contactEmail,
    telephone: settings.contactPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.registeredOffice.street,
      addressLocality: company.registeredOffice.locality,
      addressRegion: company.registeredOffice.region,
      postalCode: company.registeredOffice.postalCode,
      addressCountry: company.registeredOffice.countryCode,
    },
    taxID: "27ABEFG7021J1ZE",
    foundingDate: company.incorporated,
    founder: company.partners.map((name) => ({ "@type": "Person", name })),
  };
  return (
    <html lang="en" className="antialiased">
      <body className="antialiased">
        <JsonLd data={organization} />
        <Analytics />
        <ContactSettingsProvider settings={settings}>
          <QuoteCartProvider>
            <Navbar products={products} />
            {children}
            <Footer settings={settings} />
          </QuoteCartProvider>
        </ContactSettingsProvider>
      </body>
    </html>
  );
}
