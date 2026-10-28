import type { Metadata } from "next";

import { ApplicationsDirectory } from "@/components/applications-directory";
import { getApplications } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "Applications",
  description: "Browse published Everspan project applications, photographs and project details.",
  alternates: { canonical: "/applications/" },
};

export default async function ApplicationsPage() {
  const applications = await getApplications();

  return (
    <main className="applications-page">
      <section className="faq-page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> APPLICATIONS</p>
          <h1>Explore project <span>applications.</span></h1>
          <p>Browse project applications, photographs and details shared by Everspan. Confirm product suitability for each project with the project team.</p>
        </div>
      </section>
      <ApplicationsDirectory applications={applications} />
    </main>
  );
}
