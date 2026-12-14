# Everspan website starter

A homepage-first Next.js App Router starter using TypeScript, Tailwind CSS (for utilities/design tokens), custom responsive CSS, and Lucide icons.

## Run locally

Use Node.js 20.9+ (Node 22 LTS recommended for a new setup).

```bash
npm install
npm run dev
```

Open the local development server at `localhost:3000`.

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
│   ├── resources/page.tsx    # Sanity-managed PDF resource library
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

Applications, FAQs, blog posts, and PDF resources are managed in the existing Sanity project. The static build fetches published content from Sanity and generates the listings, detail pages, homepage blog highlights, and sitemap at build time. Add and publish resource PDFs from the Resources section in Sanity Studio. Read [docs/SANITY-CMS-SETUP.md](./docs/SANITY-CMS-SETUP.md) for environment setup and local Studio use.

The production target is the existing Hosting.com account, which serves generated files from `out/`. The existing GitHub Actions workflow rebuilds and deploys published Sanity changes after receiving the `sanity-publish` repository-dispatch event. Automatic publishing requires the owner to complete the staging check and configure the documented Sanity webhook. This task does not deploy to the live site or change DNS.

## Before showing this as final / launching

- Replace remaining image placeholders with approved, high-resolution Everspan product, project, facility and application photography. The homepage hero and About section use the supplied local images in `public/hero-images/` and `public/about-us-images/`.
- Confirm the official product list, application list, product claims, sizes/specifications and supported service areas with the client.
- Confirm that `+91 96066 06259` is the correct WhatsApp number before launch; it was taken from the supplied catalogue.
- The canonical production URL is `https://everspan.in`; `NEXT_PUBLIC_SITE_URL` is used when generating canonical metadata, sitemap URLs, and structured data.
- Approve the homepage wording and publish only verified article content in Sanity.
- The homepage calculator selector offers GFRP Rebar, Concrete Fiber, and Flooring Cost & Savings. The flooring calculator shares its component and published Sanity settings with the GFRP Rebar product page, with inputs and results side-by-side on wider screens and stacked responsively. Its estimates and reference comparisons are not quotes, approved savings, or engineering advice; Concrete Fiber rates remain illustrative.
- The homepage GFRP Rebar and Concrete Fiber calculator logic and UI are in [`lib/product-calculators.ts`](./lib/product-calculators.ts) and [`components/product-calculator.tsx`](./components/product-calculator.tsx). The shared flooring calculation engine and UI are in [`lib/flooring-calculator.ts`](./lib/flooring-calculator.ts) and [`components/flooring-calculator.tsx`](./components/flooring-calculator.tsx). Shinestar weights and GST-inclusive price defaults are based on the supplied 1 April 2026 price list and must be verified before publishing. TMT and Shinestar settings are editable in the Flooring Calculator Settings singleton; tensile-load values and CO₂ factors remain unconfigured until approved data is supplied.
- The contact form opens a prefilled email draft addressed to `everspan.fgc@gmail.com`; the visitor must send it from their email app. The website does not store or directly deliver submissions.
- Applications, FAQs, blogs, and resources have no seed content; their public pages show empty states until approved entries are published in Sanity.
- Sanity publishing updates the live static website after the publishing webhook dispatches the existing workflow and its build, export validation, and deployment succeed. See [docs/CONTENT-PUBLISHING.md](./docs/CONTENT-PUBLISHING.md) for owner setup steps.
- The product catalogue button downloads `public/catalogue/Everspan_Catalogue.pdf`.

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
