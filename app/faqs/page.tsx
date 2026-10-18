import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Product FAQs",
  description: "Find answers to common questions about Everspan products and applications.",
};

const faqGroups = [
  {
    id: "gfrp-rebar",
    name: "GFRP Rebar",
    questions: [
      {
        question: "What is GFRP rebar made from?",
        answer: "GFRP rebar is manufactured with Owens Corning ECR glass fibre and an advanced 4-part resin system.",
      },
      {
        question: "What technical values are available for GFRP rebar?",
        answer: "GFRP rebar has a tensile strength of 1100 MPa and an approximate density of 1.9 g/cm³. The size chart includes diameters from 6 mm through 34 mm; one ambiguous row is excluded pending confirmation.",
      },
      {
        question: "What supply formats are available?",
        answer: "GFRP rebar is available in 100 metre coils and custom-length straight bars as required.",
      },
      {
        question: "Are calculator results quotations?",
        answer: "No. The calculator uses illustrative demo rates and reference assumptions. Results are not prices, quotations, engineering advice or approved savings. Actual prices and the calculation basis require client confirmation.",
      },
    ],
  },
  {
    id: "gfrp-bent-element",
    name: "GFRP Bent Elements",
    questions: [
      {
        question: "What shapes are available for GFRP Bent Elements?",
        answer: "Available shapes include stirrups, U-bends, L-bends, closed links, hooks and custom shapes made to drawing. Shapes start from 6 mm.",
      },
      {
        question: "Where can GFRP Bent Elements be used?",
        answer: "Applications include crash barriers, precast elements, retaining walls, drains and channels, and custom projects.",
      },
    ],
  },
  {
    id: "gfrp-profile",
    name: "GFRP Profiles",
    questions: [
      {
        question: "Which GFRP profile shapes are available?",
        answer: "Options include solid round bars, square and rectangular tubes, round tubes, L-angles, L-bends, I-beams, flats and C-channels.",
      },
      {
        question: "Where can GFRP profiles be used?",
        answer: "Applications include poultry sheds, solar panel frames, parking structures and canopies, overhead tank structures, outdoor sheds, staircases and railings.",
      },
    ],
  },
  {
    id: "concrete-fibers",
    name: "Concrete Reinforcement Fiber",
    questions: [
      {
        question: "Which fibre types are available?",
        answer: "Options include AR glass fibre and polypropylene (PP) fibre.",
      },
      {
        question: "Are the dosage examples universal specifications?",
        answer: "No. These are examples only. Actual dosage may vary based on mix design and application.",
      },
      {
        question: "How should the M40 test results be interpreted?",
        answer: "These results are from supplied test material. Performance depends on mix design, dosage and test conditions; the results are not a performance guarantee.",
      },
    ],
  },
  {
    id: "gfrp-mesh",
    name: "GFRP Mesh",
    questions: [
      {
        question: "Which GFRP Mesh sizes are available?",
        answer: "Mesh options include 100 × 100 mm, 150 × 150 mm and 200 × 200 mm sizes with 4 mm and 6 mm bar diameters. Roll dimensions are 100 m × 2 m or 50 m × 2 m.",
      },
      {
        question: "Where can GFRP Mesh be used?",
        answer: "Applications include slabs and flooring, precast elements, retaining walls, and roads and infrastructure projects.",
      },
    ],
  },
  {
    id: "frp-manhole-covers",
    name: "FRP Manhole Covers",
    questions: [
      {
        question: "Which manhole cover sizes are available?",
        answer: "Square sizes range from 12 × 12 in to 24 × 24 in, with round sizes 16R, 18R and 24R. See the product page for dimensions.",
      },
      {
        question: "What load class do the manhole covers meet?",
        answer: "A load class is not specified here. Confirm project-specific load requirements with Everspan before selection.",
      },
    ],
  },
  {
    id: "frp-mesh-for-plastering",
    name: "Fiberglass Mesh for Plastering",
    questions: [
      {
        question: "What roll options are available?",
        answer: "Roll options include different GSMs, widths and custom sizes. Specific GSM or width values are not currently provided.",
      },
      {
        question: "Where can fiberglass mesh be used?",
        answer: "Applications include plaster reinforcement, masonry joints, wall-to-column and wall-to-beam joints, corners and openings, waterproofing systems, and renovation and repair work.",
      },
    ],
  },
  {
    id: "frp-jali-bathroom",
    name: "FRP Jali for Bathroom",
    questions: [
      {
        question: "Which bathroom jali sizes are available?",
        answer: "Available sizes include 6 × 6 in, 8 × 8 in and 10 × 10 in; custom sizes are available as required.",
      },
      {
        question: "Where are the jalis intended to be used?",
        answer: "Applications include bathroom floors, shower areas, wash areas, utility areas, and balcony or outdoor drains.",
      },
    ],
  },
];

export default function FaqsPage() {
  return (
    <main className="product-faq-page">
      <section className="faq-page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> PRODUCT INFORMATION</p>
          <h1>Frequently asked <span>questions.</span></h1>
          <p>Explore product details and common applications. For project-specific requirements, contact Everspan.</p>
        </div>
      </section>
      <nav className="faq-product-nav container" aria-label="Product FAQ sections">
        {faqGroups.map((group) => <a href={`#${group.id}`} key={group.id}>{group.name}</a>)}
      </nav>
      <div className="container faq-groups">
        {faqGroups.map((group) => (
          <section className="faq-group" id={group.id} key={group.id} aria-labelledby={`${group.id}-heading`}>
            <div className="faq-group-heading">
              <p className="eyebrow eyebrow--blue">PRODUCT FAQs</p>
              <h2 id={`${group.id}-heading`}>{group.name}</h2>
              <Link href={`/products/${group.id}`}>View product <ArrowRight size={16} /></Link>
            </div>
            <div className="faq-questions">
              {group.questions.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
