import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    ),
  },
};

export function PortableTextContent({ value }: { value?: TypedObject[] }) {
  if (!value?.length) return null;
  return <div className="portable-text-content"><PortableText value={value} components={components} /></div>;
}
