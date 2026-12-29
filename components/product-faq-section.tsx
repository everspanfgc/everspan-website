import { PortableTextContent } from "@/components/portable-text-content";
import type { FaqDocument } from "@/lib/sanity/types";

export function ProductFaqSection({ productName, faqs }: { productName: string; faqs: FaqDocument[] }) {
  if (!faqs.length) return null;

  return (
    <section className="gfrp-section product-page-faqs" aria-labelledby="product-page-faq-heading">
      <div className="container">
        <div className="gfrp-section-heading">
          <p className="eyebrow eyebrow--blue">PRODUCT FAQs</p>
          <h2 id="product-page-faq-heading">Questions about <span>{productName}.</span></h2>
        </div>
        <div className="product-page-faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq._id}>
              <summary>{faq.question}</summary>
              <PortableTextContent value={faq.answer} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
