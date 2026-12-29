import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";

type YoutubeVideoValue = { url?: string; title?: string };

function getYoutubeVideoId(url?: string) {
  if (!url) return null;
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== "https:") return null;
    if (parsedUrl.hostname === "youtu.be") return parsedUrl.pathname.slice(1).match(/^[\w-]{11}$/)?.[0] ?? null;
    if (parsedUrl.hostname === "www.youtube.com" || parsedUrl.hostname === "youtube.com" || parsedUrl.hostname === "m.youtube.com") {
      const videoId = parsedUrl.pathname === "/watch"
        ? parsedUrl.searchParams.get("v")
        : parsedUrl.pathname.match(/^\/(?:embed|shorts)\/([\w-]{11})$/)?.[1];
      return videoId?.match(/^[\w-]{11}$/)?.[0] ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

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
  types: {
    youtubeVideo: ({ value }) => {
      const video = value as YoutubeVideoValue;
      const videoId = getYoutubeVideoId(video.url);
      if (!videoId) return null;
      return (
        <figure className="portable-youtube-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            title={video.title || "YouTube video"}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          {video.title ? <figcaption>{video.title}</figcaption> : null}
        </figure>
      );
    },
  },
};

export function PortableTextContent({ value }: { value?: TypedObject[] }) {
  if (!value?.length) return null;
  return <div className="portable-text-content"><PortableText value={value} components={components} /></div>;
}
