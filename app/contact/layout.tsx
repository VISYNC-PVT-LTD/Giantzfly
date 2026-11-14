import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Quote, Sample or COA",
  description:
    "Send a quick export enquiry for Indian spices, sprouted atta, dehydrated fruits and vegetables, fruit powders or makhana: product, quantity, destination port and email. Reply within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
