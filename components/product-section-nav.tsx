import { ArrowRight } from "lucide-react";

export function ProductSectionNav({ name, links }: { name: string; links: { id: string; label: string }[] }) {
  return (
    <nav className="pp-nav" aria-label={`${name} page sections`}>
      <div className="container pp-nav-inner">
        <span className="pp-nav-label">Explore</span>
        <div className="pp-nav-links">
          {links.map((link) => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}
          <a className="pp-nav-cta" href="#quote">Request a quote <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </nav>
  );
}
