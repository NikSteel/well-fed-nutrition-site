import type { Metadata } from "next";
import { BlogIndex } from "@/components/BlogIndex";
import { formatDate, getPostsPage } from "@/lib/content";
import { openGraph } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  const { totalPages } = getPostsPage(1);
  const params: { page: string }[] = [];
  for (let p = 2; p <= totalPages; p++) params.push({ page: String(p) });
  // Static export fails on an empty list, so always emit /blog/page/2/.
  return params.length ? params : [{ page: "2" }];
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const title = `Blog & Recipes, page ${page}`;
  const href = `/blog/page/${page}/`;
  return { title, alternates: { canonical: href }, openGraph: openGraph({ title, href }) };
}

export default async function BlogPagedPage({ params }: Props) {
  const { page } = await params;
  const n = Math.max(2, Number(page) || 2);
  const { posts, totalPages } = getPostsPage(n);
  return (
    <BlogIndex
      page={n}
      totalPages={Math.max(totalPages, n)}
      posts={posts.map((p) => ({ title: p.title, href: p.href, excerpt: p.excerpt, image: p.image, dateLabel: formatDate(p.date) }))}
    />
  );
}
