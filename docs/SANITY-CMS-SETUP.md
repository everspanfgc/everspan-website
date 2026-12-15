# Sanity CMS and publishing setup

The website uses the existing Sanity project (`cmpbwv81`, dataset `production`) for blog posts, FAQs, applications, and resource PDFs. The Studio is configured as a standalone Sanity-hosted dashboard. The static website build fetches content using the `published` perspective; draft documents are not returned to the website. Resource PDFs are uploaded directly in Studio; no website code or write token is needed to add one.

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

Use Node.js 20.9+ (Node 22 LTS recommended for a new setup). Install dependencies with `npm install`, then run the website with `npm run dev` (usually `localhost:3000`). Run Sanity Studio in a separate terminal with `npm run studio` (usually `localhost:3333`). Studio sign-in uses Sanity's own authentication.

The Studio provides Blog Posts, FAQs, Applications, Resources, and a fixed-ID **Rebar Calculator Settings** singleton. Open that singleton, review its provisional starting values, and publish it to enable the rebar calculator. The initial TMT/GFRP weights, rates and prices, GST value, and grid options are unverified assumptions; confirm and edit them before relying on comparisons. Tensile-load values start blank. CO₂ estimates stay hidden until both emission factors are entered and explicitly marked verified. All calculator rates, weights, tax treatment, grid options, tensile capacity, and CO₂ factors are editable in this singleton. Sanity's built-in draft/published workflow controls public visibility; save a draft to keep settings private, and choose Publish to expose them. Resources require a title, PDF upload, category, and display order. Their short description and cover image are optional; publication date is populated by default and can be changed.

## Publish the Studio

1. Sign in to the Sanity project with an account that has project administration access.
2. From the repository root, run `npm run studio:deploy -- --url everspan` to choose the stable `everspan.sanity.studio` hostname.
3. Confirm deployment. Sanity will provide the Studio URL; if that hostname is unavailable, choose another stable name and update the owner's bookmark.
4. Add the owner as a Sanity project member with the least required content-editing role. They can then manage content from the Studio URL without the repository or a terminal.

The Rebar Calculator Settings singleton appears after this updated Studio schema is deployed. Open it, review the provisional assumptions, and publish it before expecting the calculator to work. A static website rebuild and deployment is also required for the published settings to appear on the website; a configured webhook can automate that workflow.

Studio deployment is separate from website hosting and does not change `everspan.in` DNS.

## Static website build and publishing

The Next.js frontend is configured for static export. Run `npm run build`; Next.js fetches published content from Sanity and writes the site to `out/`. The export includes published blog and application detail pages for the slugs returned by the existing Sanity queries, CMS listings, homepage blog highlights, FAQs, the Resources PDF grid, and generated sitemap and robots files. Sanity images and resource files use direct CDN URLs, and Next.js image optimization is disabled so image requests do not depend on a Next.js server.

The static website does not have runtime API routes, on-demand revalidation, or a persistent Next.js server. A published, edited, unpublished, or deleted Sanity document is reflected on the website only after a fresh successful build and deployment. The Sanity publishing workflow rebuilds and validates the export before any upload. It checks every published CMS document, generated listing and detail page, sitemap entry, product route, required local asset, and internal HTML link. A Sanity query failure, incomplete published document, missing page, or stale CMS sitemap route fails the build before deployment.

See [CONTENT-PUBLISHING.md](./CONTENT-PUBLISHING.md) for the staging-first workflow, one-time GitHub token and Sanity webhook setup, and production rollback behavior.

The production host remains the existing Hosting.com account, serving `public_html`. The workflow `.github/workflows/publish-sanity-production.yml` supports a manual staging/production choice and a `repository_dispatch` event named `sanity-publish`. Repository dispatch always deploys production; pushes to `main` do not deploy production. The workflow's production job is serialized, uploads only to a unique release directory, preserves existing top-level hidden host files and known Hosting.com configuration entries, validates the release, promotes it, and performs HTTP checks on the homepage, product routes, and sitemap. If promotion or an HTTP smoke check fails, it restores the prior `public_html`. The five newest automatic rollback directories are retained. The workflow never targets `public_html-backup-20261029`.

The canonical public URL is `https://everspan.in`. Set `NEXT_PUBLIC_SITE_URL` to that value for production builds so page metadata, structured data, sitemap URLs, and the robots sitemap reference use the production origin.

## Automatic publish setup (one time)

Do this staging test before enabling the Sanity webhook. The first manual workflow run should target staging; it does not modify `public_html`.

### 1. Create a repository-scoped GitHub token

1. In GitHub, open **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Set the resource owner to `everspanfgc`, restrict repository access to **everspan-website** only, and choose an expiration.
3. Under **Repository permissions**, grant only **Contents: Read and write**. No organization permissions or other repository permissions are needed.
4. Generate the token and store it in an approved password manager. Do not commit it, put it in `.env.local`, or paste it into a chat or build variable.
5. To rotate it, create a replacement token, update the Sanity webhook's `Authorization` header value, verify a staging run, and then revoke the old token in GitHub's token settings.

### 2. Run the staging verification

1. Open this repository's **Actions** tab and select **Publish Sanity content and deploy Everspan**.
2. Choose **Run workflow**, select branch `main`, choose target **staging**, and start it.
3. Confirm the build logs report `SANITY_EXPORT_OK`, `PRODUCT_ROUTES_OK`, `SITEMAP_OK`, and `INTERNAL_LINKS_OK`, then confirm the staging job reports `STAGING_DEPLOY_OK`.
4. The job checks the staged homepage, About and product directory pages, all 15 product pages, the current published blog/application routes, resource listing, sitemap, robots file, catalogue PDF, logo, product images, and placeholder on the hosting account. It does not change `public_html`.

The staging folder is `~/everspan-staging`. No staging HTTP hostname has been verified; if the Hosting.com account provides a preview URL, the owner can additionally inspect it in a browser. Do not configure the Sanity webhook until the staging run succeeds.

### 3. Configure the Sanity webhook

In the Sanity project, open **Manage → API → Webhooks → Create webhook** and use:

| Setting | Value |
| --- | --- |
| Name | Everspan published content |
| URL | `https://api.github.com/repos/everspanfgc/everspan-website/dispatches` |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Include drafts | Disabled |
| Include all versions | Disabled |
| HTTP method | `POST` |
| Header `Authorization` | Enter the literal `Bearer`, one space, then paste the fine-grained token directly into Sanity |
| Header `Accept` | `application/vnd.github+json` |
| Header `X-GitHub-Api-Version` | `2022-11-28` |
| Filter (GROQ) | `coalesce(after()._type, before()._type) in ["blogPost", "faq", "application", "resource", "rebarCalculatorSettings"]` |
| Projection (GROQ) | See below |

Enter the token directly into the Sanity webhook's `Authorization` header value. Sanity sends webhook projections as JSON with `Content-Type: application/json`; do not configure a form-encoded body. The project schema type names are `blogPost`, `faq`, `application`, and `resource`. Editing this repository does not modify an existing external webhook.

Use this projection:

```groq
{
  "event_type": "sanity-publish",
  "client_payload": {
    "document_type": coalesce(after()._type, before()._type),
    "document_id": coalesce(after()._id, before()._id)
  }
}
```

The filter and projection use Sanity webhook GROQ's `before()` and `after()` functions. Include `rebarCalculatorSettings` so publishing updated calculator assumptions triggers a rebuild. Save/validate them in Sanity's webhook editor before creating the webhook. Sanity's default draft/version exclusions mean draft-only edits do not dispatch. Publishing and subsequent published updates dispatch; unpublishing/deleting the published document dispatches a delete event using `before()`. Each event queues a new static build, so removed content and old slug routes are omitted from the next validated export.

### 4. Publishing and production safety

After the webhook is enabled, publishing a supported blog post, FAQ, application, resource, or rebar calculator settings document in Sanity automatically sends the repository dispatch. The dispatch builds from `main` and deploys to production only after the published Sanity dataset and static export pass validation. A normal push to `main` does not deploy production. Manual workflow runs default to staging; production is a separate manual choice and should only be used when intentionally requested.

Production deployment uploads to a unique `~/everspan-release-<run-id>-<attempt>` directory, copies hidden host configuration from the current `public_html`, verifies required pages/assets, and then moves the existing document root to a uniquely named `~/everspan-rollback-*` backup before promoting the release. A failed switch restores the prior root in the remote promotion script. A failed HTTP smoke check also triggers a rollback. On successful smoke checks the workflow keeps the five newest automatic rollback backup directories; the separately named `public_html-backup-20261029` is outside the retention pattern and is never modified. The release approach does not change DNS or upload directly over live files.

Host-side behavior cannot be confirmed until the staging run succeeds: SSH access/secrets, the actual `public_html` directory type and permissions, the effect of preserving its hidden files, available disk space for a release plus rollback copy, and any Hosting.com-specific configuration outside top-level hidden files. The production workflow intentionally stops if `public_html` is missing or is a symlink rather than a real directory. Resolve any host-layout issue before the first production dispatch; never rename hosting folders manually as part of normal publishing.

## Content entry guidance

- To add a resource, open **Resources**, create a resource, enter its title, select a category (Catalogue, Product Brochure, Technical Datasheet, Company Documents, or Other), upload a PDF, set its display order, and publish it. Description and cover image are optional. The published PDF appears on `/resources/` with a download link to the Sanity-hosted file; the link uses its original filename where available.
- Enter only client-approved project facts, photographs, locations, dimensions, and specifications. Optional project metadata can be left blank.
- Add descriptive image alt text. Do not put unverified product or performance claims into article text, project details, or metadata.
- Blog article content and FAQ answers use Sanity's rich-text editor, not Markdown or HTML.
- Sanity publication state is the draft/published workflow, not a public boolean field.
- Slugs form public URLs. Avoid changing a published slug unless the owner accepts that the old URL will no longer be present in the next export; redirects are not currently stored in Sanity.

## Verification boundaries

Local builds can validate static generation and query the published Sanity dataset without modifying it. The repository already contains the publishing workflow and supports the `sanity-publish` repository-dispatch event; automatic publishing requires the owner to complete the documented staging test and configure/enable the Sanity webhook. Studio sign-in/deployment and hosting access are separate owner-controlled steps.
