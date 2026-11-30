import type { Metadata } from "next";
import { BlogIndex } from "@/components/BlogIndex";
import { formatDate, getPostsPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog & Recipes",
  description: "Recipes, meal prep ideas and evidence-informed nutrition articles.",
  alternates: { canonical: "/blog/" },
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
