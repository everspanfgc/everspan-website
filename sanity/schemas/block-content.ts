import { defineArrayMember, defineType } from "sanity";

export const blockContent = defineType({
  name: "blockContent",
  title: "Article content",
  type: "array",
  of: [
    defineArrayMember({
      type: "object",
      name: "youtubeVideo",
      title: "YouTube video",
      fields: [
        {
          name: "url",
          title: "YouTube video URL",
          type: "url",
          validation: (Rule) => Rule.required().uri({ scheme: ["https"] }),
        },
        {
          name: "title",
          title: "Video title",
          type: "string",
          validation: (Rule) => Rule.max(120),
        },
      ],
      preview: {
        select: { title: "title", subtitle: "url" },
        prepare: ({ title, subtitle }) => ({ title: title || "YouTube video", subtitle }),
      },
    }),
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Paragraph", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet list", value: "bullet" },
        { title: "Numbered list", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Underline", value: "underline" },
        ],
        annotations: [
          {
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              {
                name: "href",
                title: "URL",
                type: "url",
                validation: (Rule) => Rule.required(),
              },
            ],
          },
        ],
      },
    }),
  ],
});
