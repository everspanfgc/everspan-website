import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { sanityConfig } from "@/lib/sanity/config";

const builder = createImageUrlBuilder({
  projectId: sanityConfig.projectId,
  dataset: sanityConfig.dataset,
});

export function sanityImageUrl(source: SanityImageSource, width: number) {
  return builder.image(source).width(width).auto("format").fit("max").url();
}
