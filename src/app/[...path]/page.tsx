import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageArticle, PostArticle } from "@/components/Article";
import { formatDate, getPages, getPosts, site } from "@/lib/content";
import { openGraph } from "@/lib/metadata";

// Serves both WordPress-style URLs:
//   /about/                       -> content/pages/about.md
//   /2025/08/28/some-post/        -> content/posts/2025-08-28-some-post.md
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...getPages().map((p) => ({ path: [p.slug] })),
    ...getPosts().map((p) => ({ path: p.path })),
  ];
}

type Props = { params: Promise<{ path: string[] }> };

function resolve(path: string[]) {
  const key = path.map((s) => decodeURIComponent(s)).join("/");
  if (path.length === 1) {
    const page = getPages().find((p) => p.slug === key);
    if (page) return { kind: "page" as const, page };
  }
  const post = getPosts().find((p) => p.path.join("/") === key);
  if (post) return { kind: "post" as const, post };
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = resolve((await params).path);
  if (!found) return {};
  if (found.kind === "page") {
    const { page } = found;
    return {
      title: page.title,
      description: page.description ?? site.description,
      alternates: { canonical: page.href },
      // Omit the key when unused: an undefined value would override the site-wide setting.
      ...(page.hidden && !site.blockIndexing ? { robots: { index: false, follow: true } } : {}),
      openGraph: openGraph(page),
    };
  }
  const { post } = found;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: post.href },
    openGraph: openGraph({
      title: post.title,
      description: post.excerpt,
      href: post.href,
      image: post.image,
      publishedTime: post.date,
    }),
  };
}

export default async function ContentPage({ params }: Props) {
  const found = resolve((await params).path);
  if (!found) notFound();

  if (found.kind === "page") {
    const { page } = found;
    const isContact = page.slug === "contact";
    return (
      <PageArticle
        title={page.title}
        image={page.image}
        html={page.html}
        contact={isContact ? { action: site.contactFormAction || undefined, email: site.email } : undefined}
      />
    );
  }

  const { post } = found;
  const related = getPosts()
    .filter((p) => p.href !== post.href)
    .slice(0, 3)
    .map((p) => ({ title: p.title, href: p.href, excerpt: p.excerpt, image: p.image, dateLabel: formatDate(p.date) }));

  return (
    <PostArticle title={post.title} dateLabel={formatDate(post.date)} image={post.image} html={post.html} related={related} />
  );
}
