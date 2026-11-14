// Remove certification labels Giantzfly does not hold (APEDA, USDA Organic, ...)
// from Sanity product documents. Spices Board is kept only on spice categories.
// Usage: node scripts/patch-certifications.mjs [--check]
import { createClient } from "next-sanity";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local", quiet: true });

const HELD = new Set(["FSSAI", "Spices Board", "IEC", "Phytosanitary"]);
const SPICES = new Set(["whole-spices", "powder-spices"]);
const check = process.argv.includes("--check");

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const docs = await client.fetch(`*[_type == "product" && defined(certifications)]{_id, name, category, certifications}`);
let changed = 0;
const tx = client.transaction();
for (const doc of docs) {
  const next = doc.certifications.filter((c) => HELD.has(c) && (c !== "Spices Board" || SPICES.has(doc.category)));
  if (next.length === doc.certifications.length) continue;
  changed++;
  console.log(`${doc._id}: ${doc.certifications.join(", ")} -> ${next.join(", ")}`);
  tx.patch(doc._id, (p) => p.set({ certifications: next }));
}
console.log(`${changed} of ${docs.length} products need changes.`);
if (!check && changed) {
  await tx.commit();
  console.log("Committed.");
}
