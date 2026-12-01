# Everspan SEO roadmap

## Guiding rule

Do SEO for pages and facts that exist and can be substantiated. Everspan is a B2B construction-materials lead-generation site, not a store. Search work must support clear product discovery and qualified enquiries, not fabricate authority, availability, or measurable outcomes.

The route tree includes the homepage, implemented product pages, contact, and Sanity-managed blog, FAQ, and application pages. Other header destinations remain planned and must not be treated as live until a route exists.

## Implemented technical foundations

The app now uses shared route metadata for titles, descriptions, canonicals, Open Graph and Twitter cards. Product details emit `Product` and `BreadcrumbList` JSON-LD; blog details emit article and breadcrumb data. The global layout emits HardwareStore structured data using the identity and address values supplied for this implementation.

The generated sitemap covers the homepage, implemented static pages, all 15 product pages, and published Sanity blog/application routes with modification timestamps. `robots.txt` allows crawling and references the sitemap. Confirm the final exported files and structured data after deployment; this code change does not itself verify production indexing or search results.

## Appropriate now: homepage and technical foundations

These tasks apply to the live routes, subject to client approval of the underlying information:

- Review the factual accuracy of page titles, descriptions, business identity, address/contact details, and product copy before public release. The configured canonical production URL is `https://everspan.in`.
- Make the homepage's purpose and enquiry path clear using factual, client-approved copy. Use one clear main heading, descriptive section headings, meaningful image alternatives, and visible contact actions.
- Replace placeholder images with approved assets and use descriptive, accurate alt text. Do not keyword-stuff alt text or describe an image that is not present.
- Check responsive rendering, accessibility, loading performance, image dimensions, keyboard behavior, and reduced-motion behavior as part of general technical quality.
- Maintain correct status codes and avoid broken internal links. Only include implemented, canonical routes in the generated sitemap; do not treat planned menu links as live destinations.
- Keep the generated canonical URLs, sitemap, and robots sitemap reference on `https://everspan.in`. Search Console properties, production indexing, and deployment verification are separate work.
- Add privacy-conscious analytics/search measurement only after ownership, consent/privacy requirements, and client approval are clear.

Do not promise rankings, traffic, leads, or SEO results. Do not publish unsupported comparative, geographic, certification, or performance claims.

## Must wait for more content or approvals

| Work | Required first |
|---|---|
| Unique metadata, canonical URL, internal linking and indexable landing content for each product | Implemented page and approved product name, description, applications, specifications, images, claims, and enquiry path |
| Product schema or other product-specific structured data | A real product detail page and complete, approved facts matching what users can see; do not use ecommerce price/availability fields without an approved real offer |
| Blog/article SEO, article schema, author/date metadata, topic clusters | Working blog routes and reviewed, original, approved articles with real authorship and publication dates |
| FAQ content/schema and answer-engine targeting | A live FAQ or relevant page and client-approved answers to real questions; markup must match visible content |
| Local landing pages, local business schema, local citations, service-area wording | Verified business identity, address/contact details, actual service areas, and approval for the intended local strategy |
| Google Business Profile setup/verification and ongoing GBP maintenance | Separate client action and account access/ownership; not included in this coding task unless explicitly agreed |
| Sitemap coverage for product, blog, and application pages | The route exists, is canonical, indexable, and ready for publication; verify generated `out/sitemap.xml` after each build |
| Link-building, ongoing content/technical SEO, reporting, recurring optimization | Explicit agreement on scope, ownership, budget, access, cadence, and success measures |
| Project/case-study SEO, testimonials, trust or certification signals | Verifiable project/customer permission and approved records; never create illustrative evidence that looks real |

## Eventual technical SEO checklist

- [ ] Confirm production hostname, HTTPS, redirects, canonical host, and canonical URL policy.
- [ ] Give every live, indexable page a unique, accurate title and description; establish one canonical URL and appropriate robots directives.
- [ ] Add a generated sitemap containing only canonical, indexable, live routes; keep staging and drafts out.
- [ ] Provide a deliberate `robots.txt`; do not use it as a substitute for authentication or `noindex`.
- [ ] Ensure useful 404 behavior, sensible redirects when URLs change, and no internal links to missing routes.
- [ ] Add breadcrumbs and descriptive internal links where the eventual page structure warrants them.
- [ ] Validate semantic HTML, heading hierarchy, image alternatives, keyboard access, mobile usability, Core Web Vitals, and image/font loading.
- [ ] Add structured data only when eligible, factual, maintained, and consistent with visible content. Validate it after deployment; structured data does not guarantee a rich result.
- [ ] Verify Search Console and any analytics/reporting properties with the client, then monitor indexing and technical issues.
- [ ] Review privacy, consent, and data retention requirements before adding measurement or marketing tags.

## Eventual local SEO checklist

Local work depends on verified business facts. Everspan/client must perform Google Business Profile setup and verification, and own ongoing GBP management, unless a later agreement explicitly assigns that work.

- [ ] Client confirms the official business name, eligible business model, address or service-area configuration, phone, website, opening hours, and categories.
- [ ] Client creates/claims and verifies the correct Google Business Profile and controls access/recovery.
- [ ] Use consistent, verified contact/business details across the site and approved external listings.
- [ ] Publish local location/service information only for places actually served and approved for public display.
- [ ] Add local business structured data only after the entity facts are verified and appear on the site.
- [ ] Request/respond to reviews only through legitimate client-managed processes; never fabricate testimonials or ratings.
- [ ] Agree who handles profile updates, reviews, listings, and ongoing reporting.

## Eventual AEO and GEO checklist

AEO (answer-engine optimization) and GEO (generative-engine optimization) are content quality and discoverability practices, not guaranteed placements.

- [ ] Build clear, concise answers to real buyer questions on the relevant live product, application, resource, and FAQ pages.
- [ ] Base every technical answer on approved product documentation or a named, qualified reviewer; include limits and context where needed.
- [ ] Explain product terminology consistently and distinguish product families without unsupported superiority claims.
- [ ] Make company identity and contact details consistent only after client verification.
- [ ] Use descriptive headings, plain language, useful internal links, and source-backed claims that can be understood without marketing context.
- [ ] Publish expert guidance only when it has a real accountable author/reviewer and an update process.
- [ ] Keep schema aligned with visible, approved content; no hidden FAQ copy, fabricated authors, or invented dates.
- [ ] Monitor search and referral evidence over time; do not promise that any generative system will cite or recommend Everspan.
