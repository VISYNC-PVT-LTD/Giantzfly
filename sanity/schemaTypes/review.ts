import { defineType, defineField } from "sanity";

const review = defineType({
  name: "review",
  title: "Review",
  type: "document",

  fields: [
    defineField({ name: "name", title: "Buyer Name", type: "string" }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
    }),
    defineField({
      name: "country",
      title: "Country",
      type: "string",
    }),
    defineField({
      name: "rating",
      title: "Rating (1-5)",
      type: "number",
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: "text",
      title: "Review Text",
      type: "text",
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
    }),
    defineField({
      name: "verified",
      title: "Verified with buyer",
      description:
        "Tick only when the buyer's identity and order were checked and they gave written permission to publish. Unticked reviews show as plain 'Buyer feedback'.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "product", title: "Product", type: "string" }),
    defineField({ name: "orderSize", title: "Order size (e.g. 5 MT)", type: "string" }),
    defineField({ name: "packaging", title: "Packaging", type: "string" }),
    defineField({ name: "scope", title: "Scope (e.g. sourcing, inspection, FOB shipment)", type: "string" }),
    defineField({ name: "result", title: "Result (e.g. repeat order received)", type: "string" }),
  ],

  preview: {
    select: { title: "name", subtitle: "text" },
  },
});

export default review;
