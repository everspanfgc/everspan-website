import { defineCliConfig } from "sanity/cli";

import { sanityConfig } from "./lib/sanity/config";

export default defineCliConfig({
  api: {
    projectId: sanityConfig.projectId,
    dataset: sanityConfig.dataset,
  },
});
