# Everspan decisions and open questions

This is the decision record for project work. “Confirmed” below means an explicit project constraint or a fact supported by the inspected repository; it does not convert unverified marketing/business copy into a verified client fact.

## Confirmed direction

- **Business model:** Everspan is a B2B construction-materials lead-generation website, not an ecommerce store. The user journey is product discovery followed by an enquiry; no cart or checkout is part of the current direction.
- **Current scope:** the homepage, shared header/footer, product directory and catalogue product pages, About page, Sanity-managed blog/FAQ/application/resource pages, and contact page are implemented. Resource PDFs are published through Sanity Studio.
- **Preservation:** retain the existing homepage hero animation and approved design changes. Do not replace working components or revert recent changes without a clear reason.
- **Stack:** Next.js App Router with TypeScript and React; Tailwind is configured, while custom CSS drives much of the design. See [PROJECT-HANDOFF.md](PROJECT-HANDOFF.md) for the inspected file map and versions.
- **Visual system:** navy `#09265D`, charcoal `#414141`, accent blue `#1456A0`, light grey `#F2F4F7`, white `#FFFFFF`, and border grey `#D7DCE3`; Montserrat headings and Inter body/navigation.
- **Calculator status:** the homepage selector offers GFRP Rebar, Concrete Fiber, and Flooring Cost & Savings. The flooring calculator shares its component and build-time Sanity settings singleton with the GFRP Rebar product page; homepage inputs and results sit side-by-side on wider screens and stack responsively. TMT defaults (INR 73/kg and 18% GST) are starting values; Shinestar weights and GST-inclusive prices use the supplied 1 April 2026 price list and must be verified before publishing. Tensile capacities and CO₂ factors remain unconfigured until approved values are entered. PDF downloads require a valid mobile number, which is not stored or transmitted. Cost comparisons are indicative only, not verified savings, structural equivalence or engineering advice. The required structural-engineer disclaimer and lower-diameter comparison warning remain visible.
- **Contact/CMS decision:** the contact form uses a prefilled email draft to `everspan.fgc@gmail.com`; the visitor must send it themselves. Sanity manages blog posts, FAQs, applications, and PDF resources. The static website includes published content at build time; a new successful build and upload are needed after content changes.
- **Catalogue asset:** the requester supplied `public/catalogue/Everspan_Catalogue.pdf` for the direct download button.
- **Content status:** homepage product/application data includes provisional examples; placeholders are not client approvals. Homepage blog highlights use published Sanity posts; no sample CMS content is added by the static-export build.
- **External work:** Google Business Profile setup and verification and ongoing SEO activity require separate client action unless later explicitly agreed.
- **SEO scope:** do not apply the main SEO changes as part of this documentation handoff. See [SEO-ROADMAP.md](SEO-ROADMAP.md) for what is appropriate now and what depends on future pages or verified content.

## Current navigation intent, not page approval

The header currently lists these 15 future product paths:

1. GFRP Rebar — `/products/gfrp-rebar`
2. GFRP Bent Element — `/products/gfrp-bent-element`
3. FRP Profiles — `/products/gfrp-profile`
4. Concrete Fibers — `/products/concrete-fibers`
5. Crack Control Fibres — `/products/crack-control-fibres`
6. Fibre Glass Mesh — `/products/frp-mesh-for-plastering`
7. GFRP Mesh — `/products/gfrp-mesh`
8. FRP Manhole Covers — `/products/frp-manhole-covers`
9. FRP Jali for Bathroom — `/products/frp-jali-bathroom`
10. FRP Cable Tray — `/products/frp-cable-tray`
11. FRP Moulded Grating — `/products/frp-moulded-grating`
12. FRP Handrails — `/products/frp-handrails`
13. FRP Benches — `/products/frp-benches`
14. Ready Plaster — `/products/ready-plaster`
15. Block Joint — `/products/block-joint`

These are menu labels and URL paths in `components/site-header.tsx`; the product directory lists all 15 current product routes. Product names, specifications, and the complete catalog remain subject to client approval.

## Unresolved; get client confirmation

- What is the final product catalog, naming, category/group structure, order, and launch priority? Should the 15 menu entries all become individual detail pages?
- What approved source material is available for each product: composition, sizes, specifications, intended applications, limitations, test evidence, certifications, safety information, images, and claims?
- Which phone, WhatsApp, email, business name, address, opening hours, service area, and shipping statements are correct and approved for publication?
- The supplied Instagram profile is `https://www.instagram.com/everspan_fgc/` and is in use. What is Everspan's official LinkedIn profile? The LinkedIn link is still the generic platform homepage.
- Which approved project, facility, product, and application photos may be published?
- Are the current homepage copy, product benefits, testimonial-like/trust statements, and application examples client-approved?
- Confirm whether the supplied GFRP Rebar comparison figures remain current and approved for public use. What client-approved dosage guidance should be used for Concrete Fiber? Until verified, the rebar cost figures are references only and fiber inputs remain illustrative.
- Is direct email delivery or request storage needed instead of the current user-sent email draft, and what privacy/consent language is required?
- Has the owner completed staging verification and configured the Sanity webhook for the existing static publishing workflow?
- Who owns Google Business Profile setup/verification and maintenance? What ongoing SEO activity, access, budget, reporting, and responsibility—if any—are explicitly in scope?
- Are analytics, consent management, Search Console, hosting, and production deployment configured, and who owns each?

## Never invent or imply

Do not fabricate or guess:

- Business address, phone/email, hours, official social URLs, service area, shipping coverage, or legal/company identity.
- Product availability, price, dimensions, composition, performance, warranty, compatibility, environmental or safety claims, certifications, or standards.
- Customer names, testimonials, reviews, project references, facility details, authorship, publication dates, or credentials.
- Market comparisons, savings, rankings, local prominence, search performance, or guaranteed SEO/AEO/GEO outcomes.
- Blog posts, FAQs, technical answers, structured-data facts, or catalogue/PDF content that have not been supplied or approved.

If source code contains a value or claim that has not been verified, treat it as existing provisional implementation—not as approval to expand or repeat it. Mark missing evidence clearly and ask the client for the source/approval before publishing.
