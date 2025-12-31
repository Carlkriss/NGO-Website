export const homeQuery = `*[_type == "home"][0]{
  heroTitle,
  heroSubtitle,
  heroCtaText,
  heroImage,
  aboutTitle,
  aboutContent,
  aboutImage,
  missionTitle,
  missionContent,
  missionPoints,
  howToHelpTitle,
  howToHelpSubtitle,
  helpOptions,
  stats,
  ctaTitle,
  ctaSubtitle,
  ctaPrimaryButton,
  ctaSecondaryButton
}`;

export const programsQuery = `*[_type == "program"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug,
  excerpt,
  mainImage
}`;

export const aboutQuery = `*[_type == "about"][0]{
  heroTitle,
  heroSubtitle,
  storyTitle,
  storyContent,
  storyImage,
  valuesTitle,
  valuesSubtitle,
  values,
  stats
}`;

export const whatWeDoQuery = `*[_type == "whatWeDo"] | order(order asc){
  _id,
  title,
  "slug": slug.current,
  icon,
  description,
  image,
  beneficiaries,
  impact,
  activities,
  order
}`;

export const galleryQuery = `*[_type == "gallery"] | order(order asc){
  _id,
  title,
  image,
  category,
  description,
  order
}`;

export const testimonialsQuery = `*[_type == "testimonial"]{
  _id,
  name,
  role,
  content,
  image,
  rating,
  featured
}`;

export const featuredTestimonialsQuery = `*[_type == "testimonial" && featured == true]{
  _id,
  name,
  role,
  content,
  image,
  rating
}`;

export const blogQuery = `*[_type == "blog"] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  author,
  publishedAt,
  excerpt,
  mainImage,
  category,
  tags
}`;

export const blogPostQuery = `*[_type == "blog" && slug.current == $slug][0]{
  _id,
  title,
  author,
  publishedAt,
  excerpt,
  mainImage,
  category,
  body,
  tags
}`;

export const volunteerQuery = `*[_type == "volunteer" && active == true]{
  _id,
  title,
  "slug": slug.current,
  description,
  requirements,
  location,
  commitment,
  category
}`;

export const contactQuery = `*[_type == "contact"][0]{
  email,
  phone,
  address,
  socialMedia,
  officeHours
}`;

export const donateQuery = `*[_type == "donate"][0]{
  heroTitle,
  heroSubtitle,
  donationMethods,
  impactAreas,
  bankDetails
}`;

export const teamQuery = `*[_type == "team"]{
  _id,
  name,
  role,
  photo,
  bio
}`;
