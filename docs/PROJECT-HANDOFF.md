# Everspan project handoff

This document records the repository state observed during the handoff. It separates implemented behavior from planned navigation and unverified business content so a future contributor can continue without treating placeholders as approvals.

## Purpose and current status

Everspan is a B2B construction-materials lead-generation website, not an ecommerce store. The goal is to introduce the company and product families and direct prospects to an enquiry conversation.

The homepage, header, and footer are established areas. All 15 product detail routes, the product directory, About page, Sanity-managed blog/FAQ/application/resource pages, and contact page are implemented. Treat product details and business claims as subject to client approval.

The repository is a homepage-first Next.js App Router project:

- Next.js 15.5, React 19, TypeScript 5.8.
- Tailwind CSS 3.4 is configured; much of the actual design is implemented in custom CSS in `app/globals.css`.
- Lucide React supplies icons.
- Montserrat is used for headings; Inter for body text and navigation, loaded by `app/layout.tsx` from Google Fonts.
- `app/layout.tsx` contains root-level title, description, Open Graph basics, robots index/follow, metadata base, and viewport metadata. `https://everspan.in` is the canonical public URL configured for production builds.
- `next.config.ts` enables static export. `npm run build` writes the complete static site to `out/`; content changes appear on the website after a successful rebuild and upload. The existing GitHub Actions workflow supports Sanity repository dispatch; the owner must configure and enable the Sanity webhook after a successful staging test.
- The package scripts include `dev`, `build`, `lint`, `test:calculators`, `validate:export`, and Sanity Studio commands.

See [AGENTS.md](../AGENTS.md) for durable implementation and content guardrails.

## Current file map

```text
app/
  globals.css              Brand tokens, responsive styles, themes and animations
  layout.tsx               Root layout, metadata, shared header/footer/contact control
  page.tsx                 Server build-time data wrapper for the interactive homepage
  applications/            Sanity application directory and generated detail routes
  blogs/                   Sanity blog listing and generated detail routes
  about/page.tsx           Company story
  contact/page.tsx         Contact form and prefilled email handoff
  products/
    page.tsx               Product directory
    gfrp-rebar/page.tsx    GFRP Rebar product detail page
    [slug]/page.tsx        Static catalogue product detail routes
  resources/page.tsx       Sanity-managed PDF resources
  faqs/page.tsx            Sanity-managed product FAQs
  robots.ts                Static robots.txt metadata route
  sitemap.ts               Static sitemap generated from site and Sanity data
components/
  homepage-content.tsx     Interactive homepage client component
  homepage-blog-highlights.tsx Build-time Sanity article highlights
  contact-form.tsx         Validated form that opens a visitor email draft
  floating-whatsapp.tsx    WhatsApp contact CTA
  gfrp-rebar-hero-image.tsx GFRP Rebar image with missing-asset fallback
  catalogue-product-page.tsx Shared product detail page for catalogue products
  image-placeholder.tsx    Replaceable image placeholder
  product-calculator.tsx   Flooring cost/savings calculator and concrete fibre quantity estimate
  site-footer.tsx          Shared footer
  site-header.tsx          Responsive navigation and interactions
  theme-toggle.tsx         Light/dark preview toggle
lib/
  site-data.ts             Site config and provisional homepage content
  sanity/                   Published Sanity client, queries, and content types
sanity/                     Sanity Studio schemas
public/images/
  everspan-logo.png        Logo asset
```

## Implemented homepage and shared shell

The homepage source currently contains:

1. Hero with an automatically advancing five-slide product spotlight, supplied local images, changing headline/benefits, manual controls, and reduced-motion handling.
2. A four-card-at-a-time product portfolio slider populated from all 15 current product routes.
3. Flooring Cost & Savings Calculator and Concrete Fiber quantity calculator. The flooring calculator offers area-only and length-by-breadth estimates (including boundary rods), compares TMT and same-diameter GFRP with the next smaller configured GFRP diameter, and applies the selected diameter to the first two materials. Rates, GST, weights, diameter options, grid spacing, tensile capacity and CO₂ settings come from the published Sanity Rebar Calculator Settings singleton; without it, the calculator explains that settings must be published. Seeded values are provisional and unverified. Tensile capacity appears only when configured, and CO₂ estimates only when both factors are marked verified. These are indicative arithmetic estimates, not quotations or engineering advice; final reinforcement selection needs qualified structural engineer approval. Fiber rates remain illustrative demo values.
4. About section using the supplied "Same Structure, 15 Years Later" image and user-provided copy.
5. Blogs preview populated with up to four published Sanity blog posts at build time; it remains empty until posts are published.

Product tiles still use replaceable image placeholders. No ecommerce flow is implemented.

The header currently includes a promotional ticker, centered brand/logo, phone and email links, a shipping statement, the supplied Everspan Instagram profile, a generic LinkedIn platform-homepage link, search, theme control, menu groups, direct contact/customer-care navigation, catalogue download, and quote CTA. The LinkedIn profile and shipping statement must be verified before public use. Calculator menu links lead directly to the calculator on each relevant product page.

The homepage calculator selector offers Flooring Cost & Savings and Concrete Fiber. The flooring calculator is also available on the GFRP Rebar product page; estimates are indicative, use provisional Sanity values until verified, and are not quotations or engineering advice.

The footer links to products, resources, applications, blogs, FAQs, about, and contact. The contact form opens an email draft to the requester-specified Everspan address; it does not send or store the request. Blog posts, FAQs, applications, and PDF resources are published in Sanity and included in static output during a build.

The theme toggle stores the selected preview theme in local storage. Keep the hero transition behavior, current responsive design, and reduced-motion support when making visual updates.

## Site structure: implemented versus planned

**Implemented:** the root homepage, shared header/footer, About page, product directory, all 15 product detail routes, `/faqs`, `/applications`, `/blogs`, `/resources`, generated blog/application detail pages, and `/contact`. Next.js exports static files to `out/`, including sitemap and robots output.

**Still later work:** direct quote-request processing and any supporting backend/admin/database. Static files must be rebuilt and uploaded for Sanity changes to appear; automatic dispatch requires the documented owner-side webhook setup. The product catalogue PDF is stored at `public/catalogue/Everspan_Catalogue.pdf`.

The header groups the 15 current product paths below into reinforcement/profiles, FRP infrastructure/fabrication, and construction materials. Product names and claims remain subject to client approval.

## Product entries and URL paths

| # | Current menu name | URL path | Status |
|---|---|---|---|
| 1 | GFRP Rebar | `/products/gfrp-rebar` | Implemented |
| 2 | GFRP Bent Element | `/products/gfrp-bent-element` | Implemented |
| 3 | FRP Profiles | `/products/gfrp-profile` | Implemented |
| 4 | Concrete Fibers | `/products/concrete-fibers` | Updated with supplied product sheet |
| 5 | Crack Control Fibres | `/products/crack-control-fibres` | Implemented from supplied product sheet |
| 6 | Fibre Glass Mesh | `/products/frp-mesh-for-plastering` | Implemented from supplied poster |
| 7 | GFRP Mesh | `/products/gfrp-mesh` | Implemented |
| 8 | FRP Manhole Covers | `/products/frp-manhole-covers` | Implemented |
| 9 | FRP Jali for Bathroom | `/products/frp-jali-bathroom` | Implemented from supplied poster |
| 10 | FRP Cable Tray | `/products/frp-cable-tray` | Updated with supplied product sheet |
| 11 | FRP Moulded Grating | `/products/frp-moulded-grating` | Updated with supplied product sheet |
| 12 | FRP Handrails | `/products/frp-handrails` | Implemented; placeholder imagery and details |
| 13 | FRP Benches | `/products/frp-benches` | Implemented; placeholder imagery and details |
| 14 | Ready Plaster | `/products/ready-plaster` | Implemented from supplied product sheet |
| 15 | Block Joint | `/products/block-joint` | Implemented from supplied product sheet |

The supplied crack-control fibre, concrete reinforcement fibre, FRP cable tray and FRP moulded grating sheets are preserved under `public/images/products/product-sheets/` and shown on their relevant detail pages.

Product naming and claims are user-directed changes but should still be confirmed before treating them as permanent client-approved catalog details.

## Brand and visual system

The primary tokens in `app/globals.css` and the Tailwind config are:

| Token | Value |
|---|---|
| Everspan navy | `#09265D` |
| Charcoal | `#414141` |
| Accent blue | `#1456A0` |
| Light grey | `#F2F4F7` |
| White | `#FFFFFF` |
| Border grey | `#D7DCE3` |

Additional CSS tokens include muted grey `#6D7480`, ink `#15233C`, and soft blue `#EAF0F8`. These are supporting tokens, not replacements for the primary palette. Typography is Montserrat headings and Inter body/navigation.

## Important decisions and outstanding work

- Keep the site enquiry-led; no store/cart/checkout.
- Preserve existing hero animation and approved visual changes; do not replace working homepage/header/footer components without a clear reason.
- Do not invent product details, prices, performance claims, standards, certifications, testimonials, project credentials, address, social URLs, service areas, or SEO claims.
- Verify the contact values, production domain, current address, service/shipping claims, and official social links with the client before launch.
- Replace placeholder imagery only with approved assets.
- Confirm the official product list, final names, category structure, product priority, and product-specific approved data before creating product pages.
- Verify and update the provisional Flooring Cost & Savings Calculator settings in Sanity before presenting rates or weights as current; add only approved tensile-load or CO₂ factors. Confirm Concrete Fiber dosage guidance before use. Area-only estimates assume one layer in both directions; length-by-breadth estimates include boundary rods. Both methods exclude laps, wastage, cutting allowance and cover requirements.
- Complete staging verification and configure/verify the Sanity webhook, including `rebarCalculatorSettings`, for automatic static-site rebuild/upload on publish, edit, and unpublish events.
- Replace the email-draft handoff with a server-side form/CRM integration if Everspan needs guaranteed delivery or submission storage.
- The README identifies quote requests, admin dashboard, blog CMS, database, analytics, structured data, and sitemap as later milestones.
- Google Business Profile setup and verification and any ongoing SEO activity require separate client action unless later explicitly agreed. See [SEO-ROADMAP.md](SEO-ROADMAP.md).

## Existing project commands

```text
npm install
npm run dev
npm run build
npm run lint
npm run test:calculators
npm run validate:export
```

The README recommends Node.js 20.9+ (Node 22 LTS for a new setup). The static export was built successfully during the migration; lint completed with existing warnings for custom-font placement and a raw image element.
