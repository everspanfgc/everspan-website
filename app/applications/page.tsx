import { ApplicationsDirectory } from "@/components/applications-directory";
import { getApplications } from "@/lib/sanity/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "GFRP and FRP Applications in Hubballi",
  description: "Browse published Everspan construction application examples and project details from Hubballi, Karnataka.",
  pathname: "/applications/",
});

export default async function ApplicationsPage() {
  const applications = await getApplications();

  return (
    <main className="applications-page">
      <section className="faq-page-hero">
        <div className="container"><h1>GFRP and FRP Applications</h1></div>
      </section>
      <ApplicationsDirectory applications={applications} />
    </main>
  );
}
