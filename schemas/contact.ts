const contact = {
  name: "contact",
  title: "Contact Information (singleton)",
  type: "document",
  fields: [
    {
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule: any) => Rule.required().email(),
    },
    {
      name: "phone",
      title: "Phone Number",
      type: "string",
    },
    {
      name: "address",
      title: "Physical Address",
      type: "text",
    },
    {
      name: "socialMedia",
      title: "Social Media Links",
      type: "object",
      fields: [
        { name: "facebook", title: "Facebook URL", type: "url" },
        { name: "twitter", title: "Twitter URL", type: "url" },
        { name: "instagram", title: "Instagram URL", type: "url" },
        { name: "linkedin", title: "LinkedIn URL", type: "url" },
      ],
    },
    {
      name: "officeHours",
      title: "Office Hours",
      type: "text",
    },
  ],
};

export default contact;
