import { PortableTextContent } from "@/components/portable-text-content";
import type { FaqDocument } from "@/lib/sanity/types";

export function ProductFaqSection({ productName, faqs }: { productName: string; faqs: FaqDocument[] }) {
  return (
    <section className="gfrp-section product-page-faqs" aria-labelledby="product-page-faq-heading">
      <div className="container">
        <div className="gfrp-section-heading">
          <h2 id="product-page-faq-heading">FAQ</h2>
        </div>
        {faqs.length ? (
          <div className="product-page-faq-list">
            {faqs.map((faq) => (
              <details className="faq-item" key={faq._id}>
                <summary>{faq.question}</summary>
                <PortableTextContent value={faq.answer} />
              </details>
            ))}
          </div>
        ) : (
          <p className="product-page-faq-empty">FAQs for {productName} are being prepared.</p>
        )}
      </div>
    </section>
  );
}
