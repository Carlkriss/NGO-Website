const home = {
  name: "home",
  title: "Home (singleton)",
  type: "document",
  fields: [
    { name: "heroTitle", title: "Hero Title", type: "string" },
    { name: "heroSubtitle", title: "Hero Subtitle", type: "text" },
    { name: "heroCtaText", title: "Hero CTA Text", type: "string" },
    { name: "heroImage", title: "Hero Image", type: "image", options: { hotspot: true } },
  ],
};
export default home;
