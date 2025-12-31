const volunteer = {
  name: "volunteer",
  title: "Volunteer Opportunities",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Position Title",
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
      name: "description",
      title: "Description",
      type: "text",
    },
    {
      name: "requirements",
      title: "Requirements",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "location",
      title: "Location",
      type: "string",
    },
    {
      name: "commitment",
      title: "Time Commitment",
      type: "string",
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Education", value: "education" },
          { title: "Health", value: "health" },
          { title: "Community", value: "community" },
          { title: "Events", value: "events" },
        ],
      },
    },
    {
      name: "active",
      title: "Active Position",
      type: "boolean",
      description: "Show this position on the volunteer page",
    },
  ],
};

export default volunteer;
