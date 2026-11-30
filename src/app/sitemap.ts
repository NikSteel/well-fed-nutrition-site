import type { MetadataRoute } from "next";
import { absoluteUrl, getPages, getPosts } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/blog/"), changeFrequency: "weekly", priority: 0.8 },
    ...getPages()
      .filter((p) => !p.hidden)
      .map((p) => ({ url: absoluteUrl(p.href), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...getPosts().map((p) => ({ url: absoluteUrl(p.href), lastModified: p.date, priority: 0.7 })),
  ];
}
