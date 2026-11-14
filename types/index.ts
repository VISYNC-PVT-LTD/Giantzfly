export type ProductCategory =
  "whole-spices" | "powder-spices" | "vegetables" | "dry-fruits" | "makhana"
  | "sprouted-atta" | "dehydrated-fruits" | "fruit-powders" | "dehydrated-vegetables";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  origin: string;
  grade: string;
  shortDescription: string;
  description: string;
  /** Longer, paragraph-broken copy for the product detail "About this product" block. Falls back to `description` when absent. */
  aboutParagraphs?: string[];
  packagingOptions: string[];
  moq: string;
  moqUnit: string;
  /** Alternative or negotiated MOQ options (display only) */
  moqOptions?: string[];
  certifications: string[];
  tags: string[];
  exportMarkets: string[];
  featured: boolean;
  image: string;
  /** Second photograph, shown on card hover and in the detail gallery. */
  imageSecondary?: string;
  badge?: string;
  /** Major production area, shown in the origin table. */
  productionArea?: string;
  /** Export potential, 1-5 stars. */
  exportPotential?: number;
  /** Value addition options offered on this line. */
  valueAddition?: string;
  /** Display price, e.g. "₹420 / kg". Absent means price on request. */
  pricePerUnit?: string;
  /** Form / cut. Shown only when filled in. */
  form?: string;
  /** Crop Season. Shown only when filled in. */
  cropSeason?: string;
  /** Moisture Limit. Shown only when filled in. */
  moistureLimit?: string;
  /** Purity. Shown only when filled in. */
  purity?: string;
  /** Size / Count. Shown only when filled in. */
  sizeCount?: string;
  /** Monthly Supply Capacity. Shown only when filled in. */
  monthlyCapacity?: string;
  /** Container Loading. Shown only when filled in. */
  containerLoading?: string;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
  packaging: string;
  notes?: string;
}

export interface QuoteRequestItem {
  product: {
    name: string;
    grade: string;
    moqUnit: string;
  };
  quantity: string | number;
  packaging: string;
  notes?: string;
}

export interface BuyerForm {
  name: string;
  company: string;
  country: string;
  email: string;
  whatsapp: string;
  notes?: string;
}
