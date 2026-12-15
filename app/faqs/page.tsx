import { PortableTextContent } from "@/components/portable-text-content";
import { getFaqs } from "@/lib/sanity/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "GFRP & FRP FAQs in Hubballi",
  description: "Find published answers about Everspan GFRP, FRP products and applications from Hubballi, Karnataka.",
  pathname: "/faqs/",
});

function categoryId(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const categoryLabels: Record<string, string> = {
  "GFRP Profiles": "FRP Profiles",
  "Concrete Reinforcement Fibre": "Concrete Fiber",
  "Fiberglass Mesh for Plastering": "Fibre Glass Mesh",
};

export default async function FaqsPage() {
  const faqs = await getFaqs();
  const groupedFaqs = new Map<string, { category: string; id: string; questions: typeof faqs }>();
  faqs.forEach((item) => {
    const category = categoryLabels[item.category] || item.category;
    const group = groupedFaqs.get(category);
    if (group) {
      group.questions.push(item);
    } else {
      groupedFaqs.set(category, { category, id: categoryId(category), questions: [item] });
    }
  });
  const groups = [...groupedFaqs.values()].sort((a, b) => {
    if (a.category === "General") return -1;
    if (b.category === "General") return 1;
    return 0;
  });

  return (
    <main className="product-faq-page">
      <section className="faq-page-hero">
        <div className="container"><h1>GFRP &amp; FRP Product FAQs</h1></div>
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
