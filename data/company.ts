/**
 * Legal identity of Giantzfly Exim LLP.
 * Every value below is copied from the registration certificates in
 * public/assets/certificates/web. Update this file when a registration is renewed.
 */
export const SITE_URL = "https://giantzfly.com";

export const company = {
  legalName: "Giantzfly Exim LLP",
  constitution: "Limited Liability Partnership",
  incorporated: "2026-05-22",
  registeredOffice: {
    street: "Sr. No. 1071, At Post Digas",
    locality: "Kudal",
    district: "Sindhudurg",
    region: "Maharashtra",
    postalCode: "416520",
    country: "India",
    countryCode: "IN",
  },
  partners: ["Dattaram Manohar Sawant", "Omkar Vijay Kadam"],
  /** Not a fixed commitment: the loading port is agreed in each quotation. */
  exportPort: "Usually Nhava Sheva (JNPT), Mumbai; final port agreed per order",
} as const;

export const registeredOfficeLine = [
  company.registeredOffice.street,
  company.registeredOffice.locality,
  `${company.registeredOffice.district}, ${company.registeredOffice.region} ${company.registeredOffice.postalCode}`,
  company.registeredOffice.country,
].join(", ");

export type Registration = {
  id: string;
  name: string;
  authority: string;
  number: string;
  detail: string;
  /** Where a buyer can check the number independently. */
  verifyUrl?: string;
  verifyHint?: string;
};

export const registrations: Registration[] = [
  {
    id: "iec",
    name: "Importer-Exporter Code (IEC)",
    authority: "Directorate General of Foreign Trade, Ministry of Commerce",
    number: "ABEFG7021J",
    detail: "Issued 07 Jul 2026",
    verifyUrl: "https://www.dgft.gov.in/CP/",
    verifyHint: "DGFT portal: Services → View Any IEC",
  },
  {
    id: "fssai",
    name: "FSSAI Central Licence",
    authority: "Food Safety and Standards Authority of India",
    number: "11526996000978",
    detail: "Trader / merchant exporter and importer. Issued 12 Sep 2026, fee paid to 11 Sep 2027",
    verifyUrl: "https://foscos.fssai.gov.in/",
    verifyHint: "FoSCoS: FBO Search by licence number",
  },
  {
    id: "rcmc",
    name: "Spices Board Registration (CRES / RCMC)",
    authority: "Spices Board India, Ministry of Commerce",
    number: "CRES/SBCB/29522/2026-2027",
    detail: "Merchant exporter of spices and spice products. Valid to 15 Sep 2029",
    verifyUrl: "https://www.indianspices.com/",
    verifyHint: "Spices Board exporter directory",
  },
  {
    id: "gst",
    name: "GST Registration (GSTIN)",
    authority: "Goods and Services Tax Network, Government of India",
    number: "27ABEFG7021J1ZE",
    detail: "Regular taxpayer, Maharashtra. Valid from 29 May 2026",
    verifyUrl: "https://services.gst.gov.in/services/searchtp",
    verifyHint: "GST portal: Search Taxpayer by GSTIN",
  },
  {
    id: "udyam",
    name: "Udyam (MSME) Registration",
    authority: "Ministry of Micro, Small and Medium Enterprises",
    number: "UDYAM-MH-31-0060340",
    detail: "Micro enterprise, classified 27 May 2026",
    verifyUrl: "https://udyamregistration.gov.in/",
  },
  {
    id: "icegate",
    name: "ICEGATE Registration",
    authority: "Central Board of Indirect Taxes and Customs",
    number: "Importer / exporter, registered 19 Jul 2026",
    detail: "Customs e-filing for shipping bills and export documents",
  },
];
