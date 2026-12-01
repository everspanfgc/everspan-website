"use client";

import { useState } from "react";
import Image from "next/image";

type ImagePlaceholderProps = {
  label: string;
  variant?: string;
  className?: string;
};

/**
 * Temporary stock photography for the design-preview phase.
 * These are relevant construction/infrastructure visuals from Unsplash, not photos of Everspan products.
 * Replace with approved Everspan product, facility and project photography before launch.
 */
const imageByVariant: Record<string, { src: string; alt: string; position?: string }> = {
  hero: {
    src: "https://images.unsplash.com/photo-1768677903496-becc4be07258?auto=format&fit=crop&w=1800&q=85",
    alt: "Construction reinforcement and rebar at an active building site",
    position: "center 48%",
  },
  rebar: {
    src: "https://images.unsplash.com/photo-1768677903496-becc4be07258?auto=format&fit=crop&w=1100&q=82",
    alt: "Reinforcement bars at a construction site",
    position: "center 50%",
  },
  mesh: {
    src: "https://images.unsplash.com/photo-1742112125761-1f4cbfaa3cfa?auto=format&fit=crop&w=1100&q=82",
    alt: "Engineers inspecting precast concrete and reinforcement work",
    position: "center 48%",
  },
  cover: {
    src: "https://images.unsplash.com/photo-1644492181635-4d3f653a2005?auto=format&fit=crop&w=1100&q=82",
    alt: "Drainage grate set into an asphalt road",
    position: "center 58%",
  },
  profiles: {
    src: "https://images.unsplash.com/photo-1745162451436-2593789f3c94?auto=format&fit=crop&w=1100&q=82",
    alt: "Steel-framed roof structure with solar panels",
    position: "center 42%",
  },
  bent: {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=84",
    alt: "Construction site with workers handling building materials",
    position: "center 52%",
  },
  fibres: {
    src: "https://images.unsplash.com/photo-1772305336606-989a457ffbae?auto=format&fit=crop&w=1100&q=82",
    alt: "Large industrial facility with concrete flooring",
    position: "center 55%",
  },
  roads: {
    src: "https://images.unsplash.com/photo-1708064235938-a4d1271c3011?auto=format&fit=crop&w=1100&q=82",
    alt: "Road construction work along an urban coastal infrastructure project in India",
    position: "center 50%",
  },
  slabs: {
    src: "https://images.unsplash.com/photo-1742112125761-1f4cbfaa3cfa?auto=format&fit=crop&w=1100&q=82",
    alt: "Construction engineers inspecting concrete slabs",
    position: "center 48%",
  },
  floors: {
    src: "https://images.unsplash.com/photo-1772305336606-989a457ffbae?auto=format&fit=crop&w=1100&q=82",
    alt: "Polished concrete flooring inside a modern industrial warehouse",
    position: "center 55%",
  },
  bridges: {
    src: "https://images.unsplash.com/photo-1568671566370-49b36c5c7805?auto=format&fit=crop&w=1100&q=82",
    alt: "Large concrete bridge and highway infrastructure",
    position: "center 50%",
  },
  water: {
    src: "https://images.unsplash.com/photo-1644492181635-4d3f653a2005?auto=format&fit=crop&w=1100&q=82",
    alt: "Roadside drainage infrastructure",
    position: "center 50%",
  },
  structures: {
    src: "https://images.unsplash.com/photo-1745162451436-2593789f3c94?auto=format&fit=crop&w=1100&q=82",
    alt: "Structural steel roof framing with solar panels",
    position: "center 42%",
  },
  about: {
    src: "https://images.unsplash.com/photo-1742112125761-1f4cbfaa3cfa?auto=format&fit=crop&w=1300&q=84",
    alt: "Engineers reviewing concrete construction work at a site",
    position: "center 42%",
  },
  "article-one": {
    src: "https://images.unsplash.com/photo-1768677903496-becc4be07258?auto=format&fit=crop&w=1100&q=82",
    alt: "Construction reinforcement in a building foundation",
    position: "center 50%",
  },
  "article-two": {
    src: "https://images.unsplash.com/photo-1708064235938-a4d1271c3011?auto=format&fit=crop&w=1100&q=82",
    alt: "Infrastructure and road construction in India",
    position: "center 50%",
  },
  "article-three": {
    src: "https://images.unsplash.com/photo-1644492181635-4d3f653a2005?auto=format&fit=crop&w=1100&q=82",
    alt: "Road drainage infrastructure detail",
    position: "center 58%",
  },
};

const fallbackImage = {
  src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=82",
  alt: "Modern construction site",
  position: "center",
};

export function ImagePlaceholder({ label, variant = "default", className = "" }: ImagePlaceholderProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const image = imageByVariant[variant] ?? fallbackImage;

  return (
    <div className={`image-placeholder image-placeholder--${variant} ${className}`}>
      <Image
        className={`image-placeholder-photo${imageLoaded ? " is-loaded" : ""}`}
        src={image.src}
        alt={image.alt || label}
        width={1200}
        height={800}
        loading={variant === "hero" ? "eager" : "lazy"}
        fetchPriority={variant === "hero" ? "high" : "auto"}
        decoding="async"
        unoptimized
        onLoad={() => setImageLoaded(true)}
        style={{ objectPosition: image.position ?? "center" }}
      />
      <span className="image-shade" aria-hidden="true" />
    </div>
  );
}
