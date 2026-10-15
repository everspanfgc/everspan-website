# Everspan project instructions

## Project purpose and boundaries

Everspan is a B2B construction-materials lead-generation website. It is not an ecommerce store. The site should help project teams understand the product range and contact Everspan; do not add cart, checkout, or transaction behavior unless the project owner explicitly changes this direction.

The homepage, header, and footer are the currently completed areas. Other items linked from the navigation are planned destinations, not proof that their pages exist. Check the actual `app/` route tree before building on an assumed page or feature.

## Preserve the current work

- Preserve the existing homepage hero slideshow, its image transitions, headline/benefit synchronization, and reduced-motion behavior. Do not replace it with a static hero or rewrite its working component without a clear, reviewed reason.
- Preserve approved visual changes and the current responsive header/footer behavior. Inspect the working tree before editing; existing local changes may be intentional and must not be discarded.
- Keep the brand palette and typography consistent with the current design system unless an explicit approved design decision changes them.
- Do not redesign or modify working components as collateral work for a content or SEO task.

## Facts, claims, and approvals

Never invent or present as verified any business address, contact detail, official social profile, service area, shipping promise, product price, specification, certification, performance claim, customer testimonial, project credential, or SEO result. Some such values and claims currently appear in source code as provisional or unverified content. Verify them with the client before repeating them in new public-facing content.

The product names and menu routes in `components/site-header.tsx` are planned navigation entries, not confirmation that all product names or the complete catalog have client approval. The six featured items in `lib/site-data.ts` are explicitly provisional and are not the same thing as the 15 menu entries. Resolve the differences with the client; do not silently reconcile them.

Google Business Profile setup and verification, and ongoing SEO work, require separate client action unless later explicitly agreed. Do not imply that either has been completed or is included in this coding work.

Calculators currently use illustrative/demo rates and reference assumptions. Keep the disclaimer visible and do not describe their results as quotes, approved savings, engineering advice, or market comparisons until the client approves their data, formulas, and basis.

## Repository map and stack

- `app/layout.tsx`: global layout and current root metadata; renders the site header, footer, and floating WhatsApp link.
- `app/page.tsx`: homepage sections, hero slideshow, and interactive calculator previews.
- `app/globals.css`: design tokens and the site's custom responsive styles, including animation and theme styles.
- `components/site-header.tsx`: responsive navigation, product groups, search, theme control, and header interactions.
- `components/site-footer.tsx`: footer content and contact links.
- `components/theme-toggle.tsx`: browser-persisted light/dark preview.
- `components/floating-whatsapp.tsx`: WhatsApp contact link.
- `components/image-placeholder.tsx`: replaceable visual placeholders.
- `lib/site-data.ts`: site configuration, six provisional featured products, application examples, and editorial ideas.
- `public/images/everspan-logo.png`: current logo asset.
- `next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `tsconfig.json`: framework and build configuration.

The inspected package manifest specifies Next.js 15.5, React 19, TypeScript 5.8, Tailwind CSS 3.4, PostCSS, and Lucide React. The visual system primarily uses custom CSS; Tailwind is configured for utilities, colors, and fonts. Fonts are loaded in `app/layout.tsx` from Google Fonts: Montserrat for headings and Inter for body/navigation. Use the checked-in package manifest as the version source of truth.

The currently present route file is `app/page.tsx` (`/`). Do not infer that linked product, blog, resource, FAQ, catalogue, or calculator routes have implementations. The README also identifies a blog CMS, quote requests, admin dashboard, database, analytics, structured data, and sitemap as later work.

## Working practices

- Read relevant source and existing docs before editing; prefer the existing data, component, and styling patterns.
- Keep changes focused, preserve responsive and accessible behavior, and respect `prefers-reduced-motion`.
- Use real, client-approved content and assets. Keep placeholders visibly provisional until they are replaced.
- Do not introduce SEO metadata, structured data, or local-business facts that the corresponding page or verified source data cannot support.
- Add or update tests when behavior changes. Run the narrowest applicable validation and report exactly what was and was not run.
- Update directly relevant project documentation when an approved decision or implementation changes.

## Existing scripts

The package manifest currently defines `npm run dev`, `npm run build`, `npm start`, and `npm run lint`. It does not define a test script.
