# Everspan decisions and open questions

This is the decision record for project work. “Confirmed” below means an explicit project constraint or a fact supported by the inspected repository; it does not convert unverified marketing/business copy into a verified client fact.

## Confirmed direction

- **Business model:** Everspan is a B2B construction-materials lead-generation website, not an ecommerce store. The user journey is product discovery followed by an enquiry; no cart or checkout is part of the current direction.
- **Current scope:** the homepage, shared header/footer, GFRP Rebar and catalogue product pages, Sanity-managed blog/FAQ/application pages, and contact page are implemented. Other linked product, resource, and backend destinations may still be planned.
- **Preservation:** retain the existing homepage hero animation and approved design changes. Do not replace working components or revert recent changes without a clear reason.
- **Stack:** Next.js App Router with TypeScript and React; Tailwind is configured, while custom CSS drives much of the design. See [PROJECT-HANDOFF.md](PROJECT-HANDOFF.md) for the inspected file map and versions.
- **Visual system:** navy `#09265D`, charcoal `#414141`, accent blue `#1456A0`, light grey `#F2F4F7`, white `#FFFFFF`, and border grey `#D7DCE3`; Montserrat headings and Inter body/navigation.
- **Calculator status:** three quantity previews cover GFRP Rebar, concrete reinforcement fibers, and cement admixture. Results only multiply user-entered inputs; product-specific dosage guidance remains illustrative pending client approval. They are not approved quotes, product pricing, engineering advice, or substantiated comparisons.
- **Contact/CMS decision:** the contact form uses a prefilled email draft to `everspan.fgc@gmail.com`; the visitor must send it themselves. Sanity manages blog posts, FAQs, and applications. The static website includes published content at build time; a new successful build and upload are needed after content changes. Build/upload automation is not configured in this stage.
- **Catalogue asset:** the requester supplied `public/catalogue/EverSpan_Catalogue.pdf` for the direct download button.
- **Content status:** homepage product/application data includes provisional examples; placeholders are not client approvals. Homepage blog highlights use published Sanity posts; no sample CMS content is added by the static-export build.
- **External work:** Google Business Profile setup and verification and ongoing SEO activity require separate client action unless later explicitly agreed.
- **SEO scope:** do not apply the main SEO changes as part of this documentation handoff. See [SEO-ROADMAP.md](SEO-ROADMAP.md) for what is appropriate now and what depends on future pages or verified content.

## Current navigation intent, not page approval

The header currently lists these 15 future product paths:

1. GFRP Rebar — `/products/gfrp-rebar`
2. GFRP Bent Element — `/products/gfrp-bent-element`
3. GFRP Profile — `/products/gfrp-profile`
4. Concrete Fibers — `/products/concrete-fibers`
5. GFRP Mesh — `/products/gfrp-mesh`
6. FRP Mesh for Plastering — `/products/frp-mesh-for-plastering`
7. FRP Manhole Covers — `/products/frp-manhole-covers`
8. FRP Jali for Bathroom — `/products/frp-jali-bathroom`
9. FRP Benches — `/products/frp-benches`
10. FRP Cable Tray — `/products/frp-cable-tray`
11. FRP Moulded Grating — `/products/frp-moulded-grating`
12. FRP Handrails — `/products/frp-handrails`
13. Nanocon Mix — `/products/nanocon-mix`
14. Cement — `/products/cement`
15. Gypsum Plaster — `/products/gypsum-plaster`

These are menu labels and planned URL paths observed in `components/site-header.tsx`; they are not a statement that product pages exist or that the catalog is final. The smaller featured list in `lib/site-data.ts` uses different names for some products and is explicitly provisional.

## Unresolved; get client confirmation

- What is the final product catalog, naming, category/group structure, order, and launch priority? Should the 15 menu entries all become individual detail pages?
- What approved source material is available for each product: composition, sizes, specifications, intended applications, limitations, test evidence, certifications, safety information, images, and claims?
- Which phone, WhatsApp, email, business name, address, opening hours, service area, and shipping statements are correct and approved for publication?
- What are the official Everspan social profile URLs? Current generic platform links are not the company's confirmed accounts.
- Which approved project, facility, product, and application photos may be published?
- Are the current homepage copy, product benefits, testimonial-like/trust statements, and application examples client-approved?
- What client-approved product-specific calculator inputs and dosage guidance should be used? Until supplied, quantity output remains illustrative.
- Is direct email delivery or request storage needed instead of the current user-sent email draft, and what privacy/consent language is required?
- What content approval/publishing roles and static build/upload automation should be implemented for the existing Sanity CMS?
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
