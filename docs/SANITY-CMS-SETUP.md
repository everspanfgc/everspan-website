# Sanity CMS and publishing setup

The website uses the existing Sanity project (`cmpbwv81`, dataset `production`) for blog posts, FAQs, and applications. The Studio is configured as a standalone Sanity-hosted dashboard. The static website build fetches content using the `published` perspective; draft documents are not returned to the website.

## Local configuration

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Existing Sanity project ID. |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset name; use `production`. |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Pinned Sanity API version. |
| `NEXT_PUBLIC_SITE_URL` | Canonical public website origin, `https://everspan.in`. |

The project ID and dataset are public identifiers, not credentials. The public website does not use a Sanity write token. Keep `.env.local` private.

## Run the website and Studio

Use Node.js 20.9+ (Node 22 LTS recommended for a new setup). Install dependencies with `npm install`, then run the website with `npm run dev` (usually `http://localhost:3000`). Run Sanity Studio in a separate terminal with `npm run studio` (usually `http://localhost:3333`). Studio sign-in uses Sanity's own authentication.

The Studio provides three sections: Blog Posts, FAQs, and Applications. Sanity's built-in draft/published workflow controls public visibility; save a draft to keep it private, and choose Publish to expose it.

## Publish the Studio

1. Sign in to the Sanity project with an account that has project administration access.
2. From the repository root, run `npm run studio:deploy -- --url everspan` to choose the stable `everspan.sanity.studio` hostname.
3. Confirm deployment. Sanity will provide the Studio URL; if that hostname is unavailable, choose another stable name and update the owner's bookmark.
4. Add the owner as a Sanity project member with the least required content-editing role. They can then manage content from the Studio URL without the repository or a terminal.

Studio deployment is separate from website hosting and does not change `everspan.in` DNS.

## Static website build and publishing

The Next.js frontend is configured for static export. Run `npm run build`; Next.js fetches published content from Sanity and writes the site to `out/`. The export includes published blog and application detail pages for the slugs returned by the existing Sanity queries, CMS listings, homepage blog highlights, FAQs, and generated sitemap and robots files. Sanity images use direct CDN URLs, and Next.js image optimization is disabled so image requests do not depend on a Next.js server.

The static website does not have runtime API routes, on-demand revalidation, or a persistent Next.js server. A published, edited, unpublished, or deleted Sanity document is reflected on the website only after a fresh successful build and deployment. The five-minute cache/revalidation behavior and `/api/revalidate` webhook endpoint do not apply to this static architecture.

The intended website host remains the existing Hosting.com Starter plan, serving the contents of `out/` from `public_html`. Build automation, secure uploads, atomic promotion/rollback, and Sanity-triggered rebuilds are not configured in this stage. Do not configure a webhook or upload the export as part of this setup. A later automation stage must ensure that a failed build cannot replace the current website with partial output and that unpublishing or changing a slug removes obsolete exported files.

The canonical public URL is `https://everspan.in`. Set `NEXT_PUBLIC_SITE_URL` to that value for production builds so page metadata, structured data, sitemap URLs, and the robots sitemap reference use the production origin.

For static export verification, inspect `out/` after a successful build. Check the home page and static routes, published blog/application detail pages, `sitemap.xml`, `robots.txt`, local public assets, and the direct Sanity CDN image URLs. Live uploads, DNS changes, Studio publishing, and end-to-end automated rebuild behavior are outside this stage.

## Content entry guidance

- Enter only client-approved project facts, photographs, locations, dimensions, and specifications. Optional project metadata can be left blank.
- Add descriptive image alt text. Do not put unverified product or performance claims into article text, project details, or metadata.
- Blog article content and FAQ answers use Sanity's rich-text editor, not Markdown or HTML.
- Sanity publication state is the draft/published workflow, not a public boolean field.
- Slugs form public URLs. Avoid changing a published slug unless the owner accepts that the old URL will no longer be present in the next export; redirects are not currently stored in Sanity.

## Verification boundaries

Local builds can validate static generation and query the published Sanity dataset without modifying it. Studio sign-in/deployment and actual production publish-to-upload automation require separate access and later implementation. Do not claim automatic publishing is active until a rebuild-and-deploy workflow has been implemented and verified end to end.
