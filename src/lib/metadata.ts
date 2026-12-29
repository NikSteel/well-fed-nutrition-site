import type { Metadata } from "next";
import { site } from "@/lib/content";

type ShareInfo = {
  title: string;
  description?: string;
  href?: string;
  image?: string;
  /** YYYY-MM-DD. Set for blog posts, which are shared as articles. */
  publishedTime?: string;
};

/**
 * Open Graph tags for link previews (Facebook, iMessage, LinkedIn, ...). Next also derives the Twitter/X card from these.
 * Next replaces a layout's `openGraph` rather than merging it, so every page needs the full set.
 */
export function openGraph({ title, description, href, image, publishedTime }: ShareInfo): Metadata["openGraph"] {
  return {
    siteName: site.title,
    locale: "en_CA",
    title,
    description: description ?? site.description,
    url: href,
    images: [image ?? site.shareImage].filter(Boolean),
    ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
  };
}
