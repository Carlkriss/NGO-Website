export const homeQuery = `*[_type == "home"][0]{
  heroTitle,
  heroSubtitle,
  heroCtaText,
  heroImage
}`;

export const programsQuery = `*[_type == "program"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug,
  excerpt,
  mainImage
}`;
