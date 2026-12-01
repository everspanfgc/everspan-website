import { defineField, defineType } from "sanity";

const resourceCategories = [
  "Catalogue",
  "Product Brochure",
  "Technical Datasheet",
  "Company Documents",
  "Other",
];

export const resource = defineType({
  name: "resource",
  title: "Resource",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(3).max(120),
    }),
    defineField({
      name: "description",
      title: "Short description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: "file",
      title: "PDF file",
      type: "file",
      options: { accept: "application/pdf" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: resourceCategories },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Thumbnail / cover image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Image description (alt text)",
          type: "string",
          validation: (Rule) => Rule.max(180),
        }),
      ],
    }),
    defineField({
      name: "publishedAt",
      title: "Publication date",
      type: "date",
      initialValue: () => new Date().toISOString().slice(0, 10),
    }),
    defineField({
      name: "displayOrder",
      title: "Display order",
      type: "number",
      description: "Smaller numbers appear first.",
      initialValue: 100,
      validation: (Rule) => Rule.required().integer().min(0),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "coverImage" },
  },
});
