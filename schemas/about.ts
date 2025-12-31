const about = {
  name: "about",
  title: "About Page (singleton)",
  type: "document",
  fields: [
    {
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
    },
    {
      name: "storyTitle",
      title: "Story Section Title",
      type: "string",
    },
    {
      name: "storyContent",
      title: "Story Content",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "storyImage",
      title: "Story Image",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "valuesTitle",
      title: "Values Section Title",
      type: "string",
    },
    {
      name: "valuesSubtitle",
      title: "Values Section Subtitle",
      type: "text",
    },
    {
      name: "values",
      title: "Core Values",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Value Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            {
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Heart", value: "heart" },
                  { title: "Users", value: "users" },
                  { title: "Target", value: "target" },
                  { title: "Award", value: "award" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      name: "stats",
      title: "Impact Statistics",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "number", title: "Number", type: "string" },
            { name: "label", title: "Label", type: "string" },
          ],
        },
      ],
    },
  ],
};

export default about;
