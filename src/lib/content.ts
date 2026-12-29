import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import siteJson from "../../content/site.json";
import homeJson from "../../content/home.json";

const CONTENT = path.join(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT, "posts");
const PAGES_DIR = path.join(CONTENT, "pages");

/** Slugs handled by dedicated routes, so a markdown page can't claim them. */
const RESERVED = new Set(["blog", "feed.xml", "images", "_next"]);

export type Link = { label: string; href: string };
export type Site = typeof siteJson;
export type Home = typeof homeJson;

export const site: Site = siteJson;
export const home: Home = homeJson;

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  image?: string;
  html: string;
  href: string;
  path: string[]; // ["2025", "08", "28", "slug"]
};

export type Page = {
  slug: string;
  title: string;
  description?: string;
  image?: string;
  html: string;
  href: string;
  /** Reachable by URL but left out of the sitemap and marked noindex. */
  hidden: boolean;
};

function toDate(value: unknown, fallback: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  return fallback;
}

function str(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function renderMarkdown(md: string): string {
  return marked.parse(md, { async: false, gfm: true }) as string;
}

function stripHtml(html: string): string {
  return html
    .replace(/<\/(p|h[1-6]|li|div|blockquote|figcaption)>|<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function makeExcerpt(html: string, words = 32): string {
  const parts = stripHtml(html).split(" ");
  return parts.length > words ? parts.slice(0, words).join(" ") + "…" : parts.join(" ");
}

function readDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
}

// Cache only for production builds, so markdown edits show up in `next dev` without a restart.
const USE_CACHE = process.env.NODE_ENV === "production";

let postsCache: Post[] | null = null;

export function getPosts(): Post[] {
  if (USE_CACHE && postsCache) return postsCache;
  const posts: Post[] = [];
  for (const file of readDir(POSTS_DIR)) {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
    const { data, content } = matter(raw);
    if (data.draft === true) continue;

    const m = file.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
    const fileDate = m?.[1] ?? "1970-01-01";
    const slug = (m?.[2] ?? file.replace(/\.md$/, "")).toLowerCase();
    const date = toDate(data.date, fileDate);
    const [y, mo, d] = date.split("-");
    const html = renderMarkdown(content);

    posts.push({
      slug,
      title: str(data.title) ?? slug,
      date,
      excerpt: str(data.excerpt) ?? makeExcerpt(html),
      image: str(data.image),
      html,
      path: [y, mo, d, slug],
      href: `/${y}/${mo}/${d}/${slug}/`,
    });
  }
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
  postsCache = posts;
  return posts;
}

let pagesCache: Page[] | null = null;

export function getPages(): Page[] {
  if (USE_CACHE && pagesCache) return pagesCache;
  const pages: Page[] = [];
  for (const file of readDir(PAGES_DIR)) {
    const slug = file.replace(/\.md$/, "").toLowerCase();
    if (RESERVED.has(slug)) continue;
    const { data, content } = matter(fs.readFileSync(path.join(PAGES_DIR, file), "utf8"));
    if (data.draft === true) continue;
    pages.push({
      slug,
      title: str(data.title) ?? slug,
      description: str(data.description),
      image: str(data.image),
      html: renderMarkdown(content),
      href: `/${slug}/`,
      hidden: data.hidden === true,
    });
  }
  pagesCache = pages;
  return pages;
}

export function getPostsPage(page: number) {
  const perPage = Math.max(1, Number(site.postsPerPage) || 10);
  const all = getPosts();
  const totalPages = Math.max(1, Math.ceil(all.length / perPage));
  return {
    posts: all.slice((page - 1) * perPage, page * perPage),
    page,
    totalPages,
  };
}

export function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function absoluteUrl(p: string): string {
  return new URL(p, site.url).toString();
}
