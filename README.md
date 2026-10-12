# Everspan website starter

A homepage-first Next.js App Router starter using TypeScript, Tailwind CSS (for utilities/design tokens), custom responsive CSS, and Lucide icons.

## Run locally

Use Node.js 20.9+ (Node 22 LTS recommended for a new setup).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For a production build:

```bash
npm run build
npm start
```

## File structure

```text
everspan-homepage-starter/
├── app/
│   ├── globals.css          # Brand tokens, responsive homepage styles
│   ├── layout.tsx           # Global shell, SEO metadata, header/footer/WhatsApp
│   └── page.tsx             # Homepage sections
├── components/
│   ├── floating-whatsapp.tsx
│   ├── image-placeholder.tsx # Consistent replaceable image blocks
│   ├── site-footer.tsx
│   └── site-header.tsx
├── lib/
│   └── site-data.ts         # Product/application copy and business contact details
├── public/
│   └── images/
│       └── everspan-logo.png
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Before showing this as final / launching

- Replace image placeholders with approved, high-resolution Everspan product, project, facility and application photography. Place assets in `public/images/` and swap the `<ImagePlaceholder />` instances for Next.js `<Image />` elements.
- Confirm the official product list, application list, product claims, sizes/specifications and supported service areas with the client.
- Confirm that `+91 96066 06259` is the correct WhatsApp number before launch; it was taken from the supplied catalogue.
- Confirm that `https://www.everspan.in` is the canonical production domain.
- Approve the homepage wording and replace editorial idea cards with real published posts once the CMS is implemented.
- The savings calculator is currently a visual preview only. Do not present it as calculating real prices until Everspan approves the three inputs, formulas and market comparison basis.
- Quote requests, admin dashboard, blog CMS, database, analytics, structured data and sitemap will be wired in later milestones.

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
