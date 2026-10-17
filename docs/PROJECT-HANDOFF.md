# Everspan project handoff

This document records the repository state observed during the handoff. It separates implemented behavior from planned navigation and unverified business content so a future contributor can continue without treating placeholders as approvals.

## Purpose and current status

Everspan is a B2B construction-materials lead-generation website, not an ecommerce store. The goal is to introduce the company and product families and direct prospects to an enquiry conversation.

The homepage, header, and footer are established areas. The GFRP Rebar detail page, seven other catalogue product pages, and catalogue-based FAQs are implemented. Other product navigation entries remain planned pages. Do not treat a link as evidence of a completed page.

The repository is a homepage-first Next.js App Router project:

- Next.js 15.5, React 19, TypeScript 5.8.
- Tailwind CSS 3.4 is configured; much of the actual design is implemented in custom CSS in `app/globals.css`.
- Lucide React supplies icons.
- Montserrat is used for headings; Inter for body text and navigation, loaded by `app/layout.tsx` from Google Fonts.
- `app/layout.tsx` currently contains root-level title, description, Open Graph basics, robots index/follow, metadata base, and viewport metadata. These claims and the production domain need client verification before being treated as final.
- The package scripts are `dev`, `build`, `start`, and `lint`; no test script is defined.

See [AGENTS.md](../AGENTS.md) for durable implementation and content guardrails.

## Current file map

```text
app/
  globals.css              Brand tokens, responsive styles, themes and animations
  layout.tsx               Root layout, metadata, shared header/footer/contact control
  page.tsx                 Homepage and its interactive sections
  products/
    gfrp-rebar/page.tsx    GFRP Rebar product detail page
    [slug]/page.tsx        Static catalogue product detail routes
  faqs/page.tsx            Catalogue-based product FAQs
components/
  floating-whatsapp.tsx    WhatsApp contact CTA
  gfrp-rebar-hero-image.tsx GFRP Rebar image with missing-asset fallback
  catalogue-product-page.tsx Shared product detail page for catalogue products
  image-placeholder.tsx    Replaceable image placeholder
  product-calculator.tsx   Reusable provisional product calculator
  site-footer.tsx          Shared footer
  site-header.tsx          Responsive navigation and interactions
  theme-toggle.tsx         Light/dark preview toggle
lib/
  site-data.ts             Site config and provisional homepage content
public/images/
  everspan-logo.png        Logo asset
```

## Implemented homepage and shared shell

The homepage source currently contains:

1. Hero with an automatically advancing four-slide product spotlight, image cross-fades, changing headline/benefits, manual controls, and reduced-motion handling.
2. Featured product cards populated from six provisional entries in `lib/site-data.ts`.
3. Four calculator previews for rebar, profiles, concrete fibre, and bent elements, rendered through `components/product-calculator.tsx`. The UI itself states that rates, reference costs, and savings are illustrative placeholders; formulas and comparison rates require approval.
4. About section with placeholder facility imagery and provisional company copy.
5. Contact/enquiry section with WhatsApp, email, and telephone actions.
6. Insights preview populated with editorial ideas, not published/approved articles.

There are replaceable image placeholders in the homepage; approved high-resolution product, facility, project, and application imagery remains outstanding. No ecommerce flow is implemented.

The header currently includes a promotional ticker, brand/logo, phone and email links, a shipping statement, generic Instagram/LinkedIn platform-homepage links, search, theme control, menu groups, catalogue link, and enquiry CTA. The header's generic social links are not Everspan profile URLs, and the shipping statement must be verified before public use.

The footer currently links to products, applications, calculator, insights, about, quote/contact, and displays contact details from `siteConfig`. The address and contact values in source are not client-verified by this handoff. Keep footer links useful and responsive, and publish only approved contact and profile information.

The theme toggle stores the selected preview theme in local storage. Keep the hero transition behavior, current responsive design, and reduced-motion support when making visual updates.

## Site structure: implemented versus planned

**Implemented:** the root homepage, shared header/footer, GFRP Rebar detail page, seven catalogue product detail pages, and `/faqs`.

**Planned/linked but not implemented:** product index and other product details not covered by the supplied catalogue/posters, blogs and CMS, resources, catalogue PDF hosting, quote-request processing, and any supporting backend/admin/database. The supplied catalogue and posters supported seven additional product families beyond rebar; no verified details were supplied for an eighth additional product.

The header currently groups the 15 planned product detail paths below into reinforcement/profiles, FRP infrastructure/fabrication, and construction materials. Keep these paths as a record of current navigation intent only; confirm final catalog, naming, grouping, and priorities with the client before building pages or promising a product.

## Fifteen planned product entries and URL paths

| # | Current menu name | Planned URL path | Status |
|---|---|---|---|
| 1 | GFRP Rebar | `/products/gfrp-rebar` | Implemented |
| 2 | GFRP Bent Element | `/products/gfrp-bent-element` | Implemented |
| 3 | GFRP Profile | `/products/gfrp-profile` | Implemented |
| 4 | Concrete Fibers | `/products/concrete-fibers` | Implemented |
| 5 | GFRP Mesh | `/products/gfrp-mesh` | Implemented |
| 6 | FRP Mesh for Plastering | `/products/frp-mesh-for-plastering` | Implemented from supplied poster |
| 7 | FRP Manhole Covers | `/products/frp-manhole-covers` | Implemented |
| 8 | FRP Jali for Bathroom | `/products/frp-jali-bathroom` | Implemented from supplied poster |
| 9 | FRP Benches | `/products/frp-benches` | Linked in header; page not present |
| 10 | FRP Cable Tray | `/products/frp-cable-tray` | Linked in header; page not present |
| 11 | FRP Moulded Grating | `/products/frp-moulded-grating` | Linked in header; page not present |
| 12 | FRP Handrails | `/products/frp-handrails` | Linked in header; page not present |
| 13 | Nanocon Mix | `/products/nanocon-mix` | Linked in header; page not present |
| 14 | Cement | `/products/cement` | Linked in header; page not present |
| 15 | Gypsum Plaster | `/products/gypsum-plaster` | Linked in header; page not present |

Names vary across current sources: for example, `site-data.ts` uses “GFRP Bent Elements” and “Concrete Reinforcement Fibres,” while the header uses “GFRP Bent Element” and “Concrete Fibers.” The six featured homepage entries do not enumerate these 15 products one-to-one. Client confirmation is required; do not silently standardize or assert that this is the final product list.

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
- Obtain client-approved calculator input assumptions, formulas, rates, and comparison basis before using calculator outputs as anything other than a design preview.
- The README identifies quote requests, admin dashboard, blog CMS, database, analytics, structured data, and sitemap as later milestones.
- Google Business Profile setup and verification and any ongoing SEO activity require separate client action unless later explicitly agreed. See [SEO-ROADMAP.md](SEO-ROADMAP.md).

## Existing project commands

```text
npm install
npm run dev
npm run build
npm start
npm run lint
```

The README recommends Node.js 20.9+ (Node 22 LTS for a new setup). This handoff does not claim that any validation command was run.
