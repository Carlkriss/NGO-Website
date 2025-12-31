const donate = {
  name: "donate",
  title: "Donation Page (singleton)",
  type: "document",
  fields: [
    {
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
    },
    {
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
    },
    {
      name: "donationMethods",
      title: "Donation Methods",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Method Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "details", title: "Details", type: "text" },
            {
              name: "icon",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Credit Card", value: "creditCard" },
                  { title: "Bank", value: "bank" },
                  { title: "Mobile Money", value: "mobileMoney" },
                  { title: "Other", value: "other" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      name: "impactAreas",
      title: "Impact Areas",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Area Title", type: "string" },
            { name: "description", title: "Description", type: "text" },
            { name: "amount", title: "Suggested Amount", type: "string" },
          ],
        },
      ],
    },
    {
      name: "bankDetails",
      title: "Bank Account Details",
      type: "object",
      fields: [
        { name: "bankName", title: "Bank Name", type: "string" },
        { name: "accountName", title: "Account Name", type: "string" },
        { name: "accountNumber", title: "Account Number", type: "string" },
      ],
    },
  ],
};

export default donate;
