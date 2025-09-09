const team = {
  name: "team",
  title: "Team Member",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "role", title: "Role", type: "string" },
    { name: "photo", title: "Photo", type: "image", options: { hotspot: true } },
    { name: "bio", title: "Bio", type: "array", of: [{ type: "block" }] },
  ],
};
export default team;
