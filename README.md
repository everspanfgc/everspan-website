# Everspan website starter

A homepage-first Next.js App Router starter using TypeScript, Tailwind CSS (for utilities/design tokens), custom responsive CSS, and Lucide icons.

## Run locally

Use Node.js 20.9+ (Node 22 LTS recommended for a new setup).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To generate the static website:

```bash
npm run build
```

The export is written to `out/`. The public website uses static HTML, JavaScript, CSS, and assets; it does not require a persistent Next.js server.

## File structure

```text
everspan-homepage-starter/
├── app/
│   ├── globals.css          # Brand tokens, responsive homepage styles
│   ├── applications/         # Sanity-managed project gallery and detail pages
│   ├── blogs/                # Sanity-managed article listing and detail pages
│   ├── contact/page.tsx      # Contact form and enquiry handoff
│   ├── faqs/page.tsx         # Sanity-managed product FAQs
│   ├── layout.tsx           # Global shell, SEO metadata, header/footer/WhatsApp
│   ├── page.tsx             # Homepage sections
│   └── products/            # GFRP Rebar and catalogue product pages
├── components/
│   ├── floating-whatsapp.tsx
│   ├── image-placeholder.tsx # Consistent replaceable image blocks
│   ├── site-footer.tsx
│   └── site-header.tsx
├── lib/
│   └── site-data.ts         # Product/application copy and business contact details
├── sanity/                  # Sanity Studio content schemas
├── sanity.config.ts         # Sanity Studio configuration
├── sanity.cli.ts            # Sanity project configuration
├── public/
│   └── images/
│       └── everspan-logo.png
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Sanity CMS

Applications, FAQs, and blog posts are managed in the existing Sanity project. The static build fetches published content from Sanity and generates the listings, detail pages, homepage blog highlights, and sitemap at build time. Read [docs/SANITY-CMS-SETUP.md](./docs/SANITY-CMS-SETUP.md) for environment setup and local Studio use.

The intended production target is the existing Hosting.com Starter plan, which serves the generated files from `out/`. A new build and upload are required for Sanity changes to appear; build and upload automation is not configured in this stage. No live deployment or DNS changes are performed by this repository setup.

## Before showing this as final / launching

- Replace image placeholders with approved, high-resolution Everspan product, project, facility and application photography. Place assets in `public/images/` and swap the `<ImagePlaceholder />` instances for Next.js `<Image />` elements.
- Confirm the official product list, application list, product claims, sizes/specifications and supported service areas with the client.
- Confirm that `+91 96066 06259` is the correct WhatsApp number before launch; it was taken from the supplied catalogue.
- The canonical production URL is `https://everspan.in`; `NEXT_PUBLIC_SITE_URL` is used when generating canonical metadata, sitemap URLs, and structured data.
- Approve the homepage wording and publish only verified article content in Sanity.
- The homepage calculators provide illustrative material-quantity previews. Rebar and fibre modes also show comparisons based on illustrative demo rates only; these are not quotes or approved savings estimates. The calculators are not engineering advice or approved dosage recommendations. Product-specific inputs and dosage guidance still require client approval.
- The five calculator modes use straightforward quantity formulas: rebar length × bar count; fibre dosage × concrete volume; admixture dosage × concrete volume in the entered unit; profile length × piece count; and assembly count × bent elements per assembly. Their calculation, validation and output units are in [`lib/product-calculators.ts`](./lib/product-calculators.ts); the UI is in [`components/product-calculator.tsx`](./components/product-calculator.tsx). Rebar and fibre cost comparisons use illustrative demo rates only.
- The contact form opens a prefilled email draft addressed to `everspan.fgc@gmail.com`; the visitor must send it from their email app. The website does not store or directly deliver submissions.
- Applications and FAQs have no seed content; their public pages show empty states until approved entries are published in Sanity.
- Sanity publishing updates the live static website only after a new successful build and upload. Build and upload automation remains a later task.
- The product catalogue button downloads `public/catalogue/EverSpan_Catalogue.pdf`.

## Theme comparison

Use the moon/sun control in the header to switch between the original light design and the optional dark preview. The selection is saved in the browser, so you can compare both versions while reviewing the page. The dark version keeps Everspan's navy/blue identity and introduces deep ink surfaces, lighter text and brighter blue accents for contrast.

## Design system

- Everspan Navy Blue: `#09265D`
- Charcoal Grey: `#414141`
- Accent Blue: `#1456A0`
- Light Grey: `#F2F4F7`
- White: `#FFFFFF`
- Border Grey: `#D7DCE3`
- Headings: Montserrat
- Body/navigation: Inter

The catalog was used as a source for provisional product-family naming and contact details only. The homepage visual system is an original layout based on the brand colours and type guidance, not the catalogue design.
