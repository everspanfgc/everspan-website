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
        <div className="container"><h1>Applications</h1></div>
      </section>
      <ApplicationsDirectory applications={applications} />
    </main>
  );
}
