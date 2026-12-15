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
              .id("rebarCalculatorSettings")
              .title("Rebar Calculator Settings")
              .child(
                S.document()
                  .schemaType("rebarCalculatorSettings")
                  .documentId("rebarCalculatorSettings"),
              ),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
});
