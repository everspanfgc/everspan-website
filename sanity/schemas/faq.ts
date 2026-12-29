import { defineArrayMember, defineField, defineType } from "sanity";
import { productSelectionOptions } from "../../lib/product-catalogue";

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
        list: [...productSelectionOptions.map(({ title }) => title), "General"],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "products",
      title: "Related products",
      type: "array",
      description: "Select the product pages where this FAQ should appear.",
      of: [defineArrayMember({ type: "string", options: { list: productSelectionOptions } })],
      validation: (Rule) => Rule.unique(),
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
