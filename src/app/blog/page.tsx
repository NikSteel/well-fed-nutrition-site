import type { Metadata } from "next";
import { BlogIndex } from "@/components/BlogIndex";
import { formatDate, getPostsPage } from "@/lib/content";
import { openGraph } from "@/lib/metadata";

const title = "Blog & Recipes";
const description = "Recipes, meal prep ideas and evidence-informed nutrition articles.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/" },
  openGraph: openGraph({ title, description, href: "/blog/" }),
};

export default function BlogPage() {
  const { posts, page, totalPages } = getPostsPage(1);
  return (
    <BlogIndex
      page={page}
      totalPages={totalPages}
      posts={posts.map((p) => ({ title: p.title, href: p.href, excerpt: p.excerpt, image: p.image, dateLabel: formatDate(p.date) }))}
    />
  );
}
