const gallery = {
  name: "gallery",
  title: "Gallery Images",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Image Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "All", value: "all" },
          { title: "Events", value: "events" },
          { title: "Programs", value: "programs" },
          { title: "Community", value: "community" },
          { title: "Impact", value: "impact" },
        ],
      },
    },
    {
      name: "description",
      title: "Description",
      type: "text",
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

export default gallery;
