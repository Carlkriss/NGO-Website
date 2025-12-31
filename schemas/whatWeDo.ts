const whatWeDo = {
  name: "whatWeDo",
  title: "What We Do (Programs Details)",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Program Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    },
    {
      name: "icon",
      title: "Icon Name",
      type: "string",
      options: {
        list: [
          { title: "Droplets", value: "droplets" },
          { title: "Heart", value: "heart" },
          { title: "Graduation Cap", value: "graduationCap" },
          { title: "Users", value: "users" },
          { title: "Hand Heart", value: "handHeart" },
        ],
      },
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "image",
      title: "Program Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "beneficiaries",
      title: "Beneficiaries Count",
      type: "string",
    },
    {
      name: "impact",
      title: "Impact Statement",
      type: "text",
    },
    {
      name: "activities",
      title: "Activities",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "order",
      title: "Display Order",
      type: "number",
    },
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
};

export default whatWeDo;
