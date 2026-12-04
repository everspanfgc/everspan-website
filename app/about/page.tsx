import type { Metadata } from "next";
import Image from "next/image";

import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description: "Learn about Everspan and its GFRP, FRP and construction-material product range from Hubballi (Hubli), Karnataka, India.",
  pathname: "/about/",
});

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="section about-section">
        <div className="container about-grid">
          <div className="about-visual-column">
            <div className="about-image-placeholder">
              <Image
                src="/about-us-images/same-structure-15-years-later.png"
                alt="The same structure shown at two points in time"
                fill
                priority
                unoptimized
                sizes="(max-width: 800px) 100vw, 48vw"
              />
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow eyebrow--blue">WHY EVERSPAN?</p>
            <h1>CONSTRUCTION HAS MOVED ON.<br /><span>SO SHOULD YOUR MATERIALS.</span></h1>
            <p className="about-lead">We bring smarter materials to everyday construction — from reinforcement and plastering to durable FRP solutions.</p>
            <p className="about-lead">Our focus is simple: help builders, engineers and project owners explore better material choices without making construction unnecessarily complicated.</p>
            <div className="about-approach">
              <h2>Our approach</h2>
              <p>We don&apos;t believe every new material is automatically better.</p>
              <p>We believe the right material, used in the right application, can make a meaningful difference.</p>
              <p>That&apos;s the thinking behind Everspan.</p>
            </div>
            <p className="about-tagline">Build Beyond Ordinary.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
