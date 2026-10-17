import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Product FAQs",
  description: "Browse answers based on the supplied Everspan product catalogue and product posters.",
};

const faqGroups = [
  {
    id: "gfrp-rebar",
    name: "GFRP Rebar",
    questions: [
      {
        question: "What is GFRP rebar made from?",
        answer: "The supplied catalogue describes GFRP rebar as manufactured with Owens Corning ECR glass fibre and an advanced 4-part resin system.",
      },
      {
        question: "What technical values are listed for GFRP rebar?",
        answer: "The catalogue lists a tensile strength of 1100 MPa and an approximate density of 1.9 g/cm³. Its size chart lists diameters from 6 mm through 34 mm, with one additional ambiguous row excluded from the product page pending client confirmation.",
      },
      {
        question: "What supply formats are shown?",
        answer: "The catalogue states that GFRP rebar is available in 100 metre coils and custom-length straight bars as required.",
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
        question: "What shapes are shown for GFRP Bent Elements?",
        answer: "The catalogue shows stirrups, U-bends, L-bends, closed links, hooks and custom shapes made as per drawing. It states that available shapes start from 6 mm.",
      },
      {
        question: "What applications are listed?",
        answer: "Catalogue examples include crash barriers, precast elements, retaining walls, drains and channels, and custom applications.",
      },
    ],
  },
  {
    id: "gfrp-profile",
    name: "GFRP Profiles",
    questions: [
      {
        question: "Which GFRP profile shapes are shown?",
        answer: "The catalogue shows solid round bars, square and rectangular tubes, round tubes, L-angles, L-bends, I-beams, flats and C-channels.",
      },
      {
        question: "Which profile applications are listed?",
        answer: "Examples in the catalogue include poultry sheds, solar panel frames, parking structures and canopies, overhead tank structures, outdoor sheds, staircases and railings.",
      },
    ],
  },
  {
    id: "concrete-fibers",
    name: "Concrete Reinforcement Fiber",
    questions: [
      {
        question: "Which fibre types are listed?",
        answer: "The catalogue lists AR glass fibre and polypropylene (PP) fibre.",
      },
      {
        question: "Are the dosage examples universal specifications?",
        answer: "No. They are supplied dosage examples only. The catalogue notes that actual dosage may vary based on mix design and application.",
      },
      {
        question: "How should the M40 test results be interpreted?",
        answer: "The catalogue labels them as results from supplied test material and states that performance depends on mix design, dosage and test conditions. They are not a performance guarantee.",
      },
    ],
  },
  {
    id: "gfrp-mesh",
    name: "GFRP Mesh",
    questions: [
      {
        question: "Which GFRP Mesh sizes are listed?",
        answer: "The catalogue lists 100 × 100 mm, 150 × 150 mm and 200 × 200 mm mesh sizes with 4 mm and 6 mm bar diameters. Roll dimensions are shown as 100 m × 2 m or 50 m × 2 m.",
      },
      {
        question: "Which applications are shown?",
        answer: "The catalogue lists slabs and flooring, precast elements, retaining walls, and roads and infrastructure projects.",
      },
    ],
  },
  {
    id: "frp-manhole-covers",
    name: "FRP Manhole Covers",
    questions: [
      {
        question: "Which manhole cover sizes are shown?",
        answer: "The catalogue shows six square sizes from 12 × 12 in to 24 × 24 in, and round sizes 16R, 18R and 24R. Refer to the product page for the dimensions shown in the catalogue.",
      },
      {
        question: "Does the catalogue specify a load class?",
        answer: "The supplied catalogue mentions high load-bearing capacity but does not provide a load class on the page. Confirm project-specific load requirements with Everspan before selection.",
      },
    ],
  },
  {
    id: "frp-mesh-for-plastering",
    name: "Fiberglass Mesh for Plastering",
    questions: [
      {
        question: "What roll options are listed?",
        answer: "The supplied poster lists different GSM options, various widths and custom sizes. It does not provide specific GSM or width values.",
      },
      {
        question: "Which applications are shown?",
        answer: "The poster lists plaster reinforcement, masonry joints, wall-to-column and wall-to-beam joints, corners and openings, waterproofing systems, and renovation and repair work.",
      },
    ],
  },
  {
    id: "frp-jali-bathroom",
    name: "FRP Jali for Bathroom",
    questions: [
      {
        question: "Which bathroom jali sizes are shown?",
        answer: "The supplied poster shows 6 × 6 in, 8 × 8 in and 10 × 10 in sizes, and states that custom sizes are available as required.",
      },
      {
        question: "Where are the jalis intended to be used?",
        answer: "The poster lists bathroom floors, shower areas, wash areas, utility areas, and balcony or outdoor drains.",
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
          <p>Answers below follow the supplied product catalogue and posters. For project-specific requirements, contact Everspan.</p>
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
