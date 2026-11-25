import type { Metadata } from "next";
import { Download, ExternalLink, FileText } from "lucide-react";

import { getResources } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Resources",
  description: "View and download Everspan product pricelists, catalogues and technical resources.",
  alternates: { canonical: "/resources/" },
};

function downloadUrl(url: string, filename: string) {
  const fileUrl = new URL(url);
  fileUrl.searchParams.set("dl", filename);
  return fileUrl.toString();
}

export default async function ResourcesPage() {
  const resources = await getResources();
  const categories = ["Pricelists", "Catalogues", "Technical"];
  const groups = categories.map((category) => ({
    category,
    resources: resources.filter((resource) => resource.category === category),
  })).filter((group) => group.resources.length > 0);

  return (
    <main className="resources-page">
      <header className="simple-page-header">
        <div className="container"><h1>Resources</h1></div>
      </header>
      <div className="container resources-listing">
        {groups.length ? groups.map((group) => (
          <section className="resource-group" key={group.category} aria-labelledby={`resource-${group.category}`}>
            <h2 id={`resource-${group.category}`}>{group.category}</h2>
            <div className="resource-grid">
              {group.resources.map((resource) => (
                <article className="resource-card" key={resource._id}>
                  <div className="resource-card-heading">
                    <span className="resource-icon" aria-hidden="true"><FileText size={22} /></span>
                    <div>
                      <h3>{resource.title}</h3>
                      <p>{resource.description}</p>
                    </div>
                  </div>
                  <div className="resource-card-actions">
                    <a className="resource-view-link" href={resource.file.url} target="_blank" rel="noreferrer">
                      <ExternalLink size={16} aria-hidden="true" /> View
                    </a>
                    <a className="resource-download-link" href={downloadUrl(resource.file.url, resource.file.filename)}>
                      <Download size={16} aria-hidden="true" /> Download
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )) : (
          <div className="resource-empty-state">
            <FileText size={28} aria-hidden="true" />
            <h2>Resources will appear here</h2>
            <p>Published PDF resources will be available to view and download from this page.</p>
          </div>
        )}
      </div>
    </main>
  );
}
