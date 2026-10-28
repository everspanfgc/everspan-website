import type { Metadata } from "next";

import { PortableTextContent } from "@/components/portable-text-content";
import { getFaqs } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Product FAQs",
  description: "Find published answers to common questions about Everspan products and applications.",
  alternates: { canonical: "/faqs/" },
};

function categoryId(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function FaqsPage() {
  const faqs = await getFaqs();
  const groups = [...new Set(faqs.map((item) => item.category))].map((category) => ({
    category,
    id: categoryId(category),
    questions: faqs.filter((item) => item.category === category),
  }));

  return (
    <main className="product-faq-page">
      <section className="faq-page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> PRODUCT INFORMATION</p>
          <h1>Frequently asked <span>questions.</span></h1>
          <p>Explore published product information and common applications. For project-specific requirements, contact Everspan.</p>
        </div>
      </section>
      {groups.length ? (
        <>
          <nav className="faq-product-nav container" aria-label="FAQ categories">
            {groups.map((group) => <a href={`#${group.id}`} key={group.id}>{group.category}</a>)}
          </nav>
          <div className="container faq-groups">
            {groups.map((group) => (
              <section className="faq-group" id={group.id} key={group.id} aria-labelledby={`${group.id}-heading`}>
                <div className="faq-group-heading">
                  <p className="eyebrow eyebrow--blue">PRODUCT FAQs</p>
                  <h2 id={`${group.id}-heading`}>{group.category}</h2>
                </div>
                <div className="faq-questions">
                  {group.questions.map((item) => (
                    <details className="faq-item" key={item._id}>
                      <summary>{item.question}</summary>
                      <PortableTextContent value={item.answer} />
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </>
      ) : (
        <div className="container applications-empty-state faq-empty-state">
          <h2>FAQs coming soon</h2>
          <p>Published answers to common questions will appear here.</p>
        </div>
      )}
    </main>
  );
}
