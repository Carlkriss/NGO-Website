const home = {
  name: "home",
  title: "Home Page (singleton)",
  type: "document",
  fields: [
    // Hero Section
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
      name: "heroCtaText",
      title: "Hero CTA Text",
      type: "string",
    },
    {
      name: "heroImage",
      title: "Hero Background Image",
      type: "image",
      options: { hotspot: true },
    },
    
    // About Section
    {
      name: "aboutTitle",
      title: "About Section Title",
      type: "string",
    },
    {
      name: "aboutContent",
      title: "About Content",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "aboutImage",
      title: "About Section Image",
      type: "image",
      options: { hotspot: true },
    },
    
    // Mission Section
    {
      name: "missionTitle",
      title: "Mission Section Title",
      type: "string",
    },
    {
      name: "missionContent",
      title: "Mission Content",
      type: "text",
    },
    {
      name: "missionPoints",
      title: "Mission Points",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Point Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
          ],
        },
      ],
    },
    
    // How to Help Section
    {
      name: "howToHelpTitle",
      title: "How to Help Title",
      type: "string",
    },
    {
      name: "howToHelpSubtitle",
      title: "How to Help Subtitle",
      type: "text",
    },
    {
      name: "helpOptions",
      title: "Help Options",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Option Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "link", title: "Link", type: "string" },
            {
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Heart", value: "heart" },
                  { title: "Users", value: "users" },
                  { title: "Hand", value: "hand" },
                  { title: "Gift", value: "gift" },
                ],
              },
            },
          ],
        },
      ],
    },
    
    // Stats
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
            {
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Users", value: "users" },
                  { title: "Heart", value: "heart" },
                  { title: "Target", value: "target" },
                  { title: "Award", value: "award" },
                ],
              },
            },
          ],
        },
      ],
    },
    
    // CTA Section
    {
      name: "ctaTitle",
      title: "CTA Section Title",
      type: "string",
    },
    {
      name: "ctaSubtitle",
      title: "CTA Subtitle",
      type: "text",
    },
    {
      name: "ctaPrimaryButton",
      title: "Primary Button Text",
      type: "string",
    },
    {
      name: "ctaSecondaryButton",
      title: "Secondary Button Text",
      type: "string",
    },
  ],
};

export default home;
