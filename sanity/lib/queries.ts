export const productFields = `
  _id,
  id,
  "slug": slug.current,
  name,
  category,
  origin,
  productionArea,
  grade,
  shortDescription,
  description,
  aboutParagraphs,
  packagingOptions,
  moq,
  moqUnit,
  moqOptions,
  quantityAvailable,
  hsCode,
  shelfLife,
  leadTime,
  form,
  cropSeason,
  moistureLimit,
  purity,
  sizeCount,
  monthlyCapacity,
  containerLoading,
  certifications,
  tags,
  exportMarkets,
  exportPotential,
  valueAddition,
  featured,
  badge,
  "image": image.asset->url,
  "imageSecondary": imageSecondary.asset->url
`;

export const productBySlugQuery = `
*[
  _type == "product" && !(_id in path("drafts.**")) && !(_id in path("versions.**")) &&
  category == $category &&
  slug.current == $slug
][0]{${productFields}}
`;

export const productsByCategoryQuery = `
*[
  _type == "product" && !(_id in path("drafts.**")) && !(_id in path("versions.**")) &&
  category == $category
]{${productFields}}
`;

export const allProductsQuery = `
*[_type == "product" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))] | order(name asc){${productFields}}
`;

const searchableProducts = `
  _type == "product" && !(_id in path("drafts.**")) && !(_id in path("versions.**")) &&
  ($search == "" || lower(name) match $search || lower(category) match $search || lower(origin) match $search || count(tags[lower(@) match $search]) > 0)
`;

export const productsPageQuery = `
*[${searchableProducts}] | order(name asc)[$start...$end]{${productFields}}
`;

export const productsPageCountQuery = `count(*[${searchableProducts}])`;

export const allReviewsQuery = `
*[_type == "review"] | order(date desc){
  _id,
  verified,
  product,
  orderSize,
  packaging,
  scope,
  result,
  name,
  company,
  country,
  rating,
  text,
  date
}
`;
