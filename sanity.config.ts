import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { sanityConfig } from "./lib/sanity/config";
import { schemaTypes } from "./sanity/schemas";

export default defineConfig({
  name: "everspan",
  title: "Everspan Content Studio",
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
  basePath: "/",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Everspan Content")
          .items([
            S.documentTypeListItem("blogPost").title("Blog Posts"),
            S.documentTypeListItem("faq").title("FAQs"),
            S.documentTypeListItem("application").title("Applications"),
            S.documentTypeListItem("resource").title("Resources"),
            S.listItem()
              .id("flooringCalculatorSettings")
              .title("Flooring Calculator Settings")
              .child(
                S.document()
                  .schemaType("flooringCalculatorSettings")
                  .documentId("flooringCalculatorSettings"),
              ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter((template) => template.schemaType !== "flooringCalculatorSettings"),
  },
  document: {
    actions: (actions, context) => context.schemaType === "flooringCalculatorSettings"
      ? actions.filter(({ action }) => action !== "delete" && action !== "duplicate")
      : actions,
  },
});
