"use client";

import { useState } from "react";
import Image from "next/image";

export function GfrpRebarHeroImage({ src }: { src: string }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  if (imageUnavailable) {
    return (
      <div className="gfrp-image-fallback" role="img" aria-label="GFRP Rebar product image unavailable">
        <strong>GFRP Rebar</strong>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt="GFRP rebar for concrete reinforcement"
      fill
      priority
      fetchPriority="high"
      sizes="(max-width: 800px) 100vw, 52vw"
      onError={() => setImageUnavailable(true)}
    />
  );
}
