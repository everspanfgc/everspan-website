"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type SiteSearchItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  href: string;
};

function normalizeSearchText(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase();
}

export function SiteSearchResults({ items }: { items: SiteSearchItem[] }) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const terms = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  const results = terms.length
    ? items.filter((item) => {
        const searchableText = normalizeSearchText(`${item.title} ${item.category} ${item.description}`);
        return terms.every((term) => searchableText.includes(term));
      })
    : [];

  return (
    <main className="search-page">
      <section className="faq-page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> SITE SEARCH</p>
          <h1>{query ? <>Results for <span>&ldquo;{query}&rdquo;</span></> : <>Search <span>Everspan.</span></>}</h1>
          <p>Find published project applications and articles.</p>
        </div>
      </section>
      <section className="container search-results-section" aria-label="Search results">
        {!query ? (
          <div className="applications-empty-state">
            <h2>Enter a search term</h2>
            <p>Use the search button in the header to find articles and project applications.</p>
          </div>
        ) : results.length ? (
          <>
            <p className="search-results-count">{results.length} {results.length === 1 ? "result" : "results"}</p>
            <div className="search-results">
              {results.map((item) => (
                <article className="search-result-card" key={item.id}>
                  <p className="eyebrow eyebrow--blue">{item.category}</p>
                  <h2><Link href={item.href}>{item.title}</Link></h2>
                  <p>{item.description}</p>
                  <Link className="application-directory-action" href={item.href}>View {item.category.toLocaleLowerCase()}</Link>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="applications-empty-state">
            <h2>No results found</h2>
            <p>Try a different search term.</p>
          </div>
        )}
      </section>
    </main>
  );
}
