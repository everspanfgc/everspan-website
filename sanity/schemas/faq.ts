import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (Rule) => Rule.required().min(8).max(180),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "blockContent",
      description: "Write a concise answer in the rich-text editor.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          "GFRP Rebar",
          "GFRP Bent Elements",
          "GFRP Profiles",
          "Concrete Reinforcement Fibre",
          "GFRP Mesh",
          "FRP Manhole Covers",
          "Fiberglass Mesh for Plastering",
          "FRP Jali for Bathroom",
          "General",
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "displayOrder",
      title: "Display order",
      type: "number",
      description: "Smaller numbers appear first. Use the same number to keep related items together.",
      initialValue: 100,
      validation: (Rule) => Rule.required().integer().min(0),
    }),
  ],
  preview: { select: { title: "question", subtitle: "category" } },
});
