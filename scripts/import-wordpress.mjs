#!/usr/bin/env node
/**
 * One-time WordPress -> markdown importer for Well Fed Nutrition.
 *
 * Pulls every published post and page from the public WordPress REST API,
 * converts the HTML to markdown, downloads every referenced image from
 * wp-content/uploads into public/images/uploads, and rewrites links so the
 * new site keeps the old URLs.
 *
 * Usage:
 *   npm run import
 *   npm run import -- --site=https://wellfednutrition.ca --hide="meal-plan" --exclude="^sample-page$"
 *
 * Options:
 *   --site=URL       WordPress site (default https://wellfednutrition.ca)
 *   --exclude=REGEX  skip pages/posts whose slug matches
 *   --hide=REGEX     import pages whose slug matches as hidden (not in sitemap, noindex).
 *                    Default "meal-plan" (the 3-Day Meal Plan Recipes pages).
 *   --no-images      don't download images
 *   --keep           don't delete existing markdown in content/posts and content/pages first
 */
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

// ---------- options ----------
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...v] = a.replace(/^--/, "").split("=");
    return [k, v.length ? v.join("=") : true];
  }),
);
const SITE = String(args.site || "https://wellfednutrition.ca").replace(/\/+$/, "");
const HOST = new URL(SITE).host.replace(/^www\./, "");
const EXCLUDE = args.exclude ? new RegExp(String(args.exclude), "i") : null;
const HIDE = new RegExp(String(args.hide ?? "meal-plan"), "i");
const RESERVED = new Set(["blog", "feed.xml", "images"]);

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POSTS_DIR = path.join(ROOT, "content/posts");
const PAGES_DIR = path.join(ROOT, "content/pages");
const UPLOADS_DIR = path.join(ROOT, "public/images/uploads");
const UA = { "User-Agent": "wellfed-static-migration/1.0" };

// ---------- helpers ----------
const NAMED = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", laquo: "«", raquo: "»", eacute: "é", egrave: "è",
  agrave: "à", ccedil: "ç", ecirc: "ê", deg: "°", times: "×", frac12: "½", frac14: "¼", frac34: "¾",
};
function decodeEntities(s = "") {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&([a-z0-9]+);/gi, (m, name) => NAMED[name.toLowerCase()] ?? m);
}
const stripTags = (html = "") => decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const yamlStr = (v) => JSON.stringify(String(v)); // JSON strings are valid YAML double-quoted scalars
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function getJson(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return { data: await res.json(), totalPages: Number(res.headers.get("x-wp-totalpages") || 1) };
}

async function fetchAll(type) {
  const out = [];
  for (let page = 1; ; page++) {
    const url = `${SITE}/wp-json/wp/v2/${type}?per_page=100&page=${page}&status=publish&_embed=wp:featuredmedia`;
    const { data, totalPages } = await getJson(url);
    out.push(...data);
    process.stdout.write(`  ${type}: page ${page}/${totalPages} (${out.length} so far)\n`);
    if (page >= totalPages) break;
  }
  return out;
}

// ---------- URL rewriting ----------
const uploads = new Set();
const H = escRe(HOST);
const UPLOAD_RE = new RegExp(
  String.raw`(?:https?:)?\/\/(?:i[0-3]\.wp\.com\/)?(?:www\.)?${H}\/wp-content\/uploads\/([^"'\s?#)<>]+)(?:\?[^"'\s)<>]*)?`,
  "gi",
);
const INTERNAL_RE = new RegExp(String.raw`(?:https?:)?\/\/(?:www\.)?${H}(\/[^"'\s)<>]*)?`, "gi");

function rewriteUrls(text) {
  return text
    .replace(UPLOAD_RE, (_, p) => {
      uploads.add(p);
      return `/images/uploads/${p}`;
    })
    .replace(INTERNAL_RE, (_, p) => p || "/");
}

function featuredImage(item) {
  const media = item._embedded?.["wp:featuredmedia"]?.[0];
  const src = media?.source_url;
  return src ? rewriteUrls(src) : undefined;
}

// ---------- HTML -> markdown ----------
const td = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
  emDelimiter: "*",
  hr: "---",
});
td.use(gfm);
td.remove(["script", "style", "noscript", "form", "button", "input", "select", "textarea", "svg"]);
td.keep(["iframe", "video", "audio"]);
td.addRule("wp-junk", {
  filter: (node) =>
    node.nodeType === 1 &&
    /\b(sharedaddy|sd-sharing|jp-relatedposts|wpforms|wpcnt|jetpack-likes|wp-block-jetpack-subscriptions|post-navigation)/i.test(
      node.getAttribute("class") || "",
    ),
  replacement: () => "",
});
// The page template already renders the title as <h1>
td.addRule("demote-h1", { filter: "h1", replacement: (c) => `\n\n## ${c.trim()}\n\n` });
td.addRule("figcaption", {
  filter: "figcaption",
  replacement: (c) => (c.trim() ? `\n\n*${c.trim()}*\n\n` : ""),
});

function cleanHtml(html) {
  return (
    html
      // Jetpack lazy/original image sources -> real src
      .replace(/<img\b[^>]*>/gi, (tag) => {
        const real = tag.match(/data-(?:lazy-src|orig-file)="([^"]+)"/i);
        return real ? tag.replace(/\ssrc="[^"]*"/i, ` src="${real[1]}"`) : tag;
      })
      .replace(/\s(?:srcset|sizes|data-[\w-]+|loading|decoding)=("[^"]*"|'[^']*')/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
  );
}

function toMarkdown(html) {
  const md = td.turndown(rewriteUrls(cleanHtml(html)));
  return (
    md
      .replace(/^[ \t ]+$/gm, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  );
}

function excerptOf(item) {
  return stripTags(item.excerpt?.rendered || "")
    .replace(/\s*(\[…\]|\[\.\.\.\]|…\s*Continue reading.*|Continue reading.*|Read More.*)$/i, "")
    .trim();
}

function frontMatter(obj) {
  const lines = Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== "" && v !== null)
    .map(([k, v]) => (typeof v === "boolean" ? `${k}: ${v}` : `${k}: ${yamlStr(v)}`));
  return `---\n${lines.join("\n")}\n---\n\n`;
}

async function clearMarkdown(dir) {
  if (!existsSync(dir)) return;
  for (const f of await fs.readdir(dir)) if (f.endsWith(".md")) await fs.unlink(path.join(dir, f));
}

// ---------- images ----------
async function collectJsonImageRefs() {
  for (const f of ["content/site.json", "content/home.json"]) {
    const text = await fs.readFile(path.join(ROOT, f), "utf8").catch(() => "");
    for (const m of text.matchAll(/\/images\/uploads\/([^"'\s?#)]+)/g)) uploads.add(m[1]);
  }
}

async function downloadImages() {
  const list = [...uploads];
  let done = 0;
  const failed = [];
  const worker = async () => {
    while (list.length) {
      const rel = list.shift();
      const dest = path.join(UPLOADS_DIR, decodeURIComponent(rel));
      if (!dest.startsWith(UPLOADS_DIR + path.sep)) continue; // path traversal guard
      if (existsSync(dest)) {
        done++;
        continue;
      }
      try {
        const res = await fetch(`${SITE}/wp-content/uploads/${rel}`, { headers: UA });
        if (!res.ok) throw new Error(String(res.status));
        await fs.mkdir(path.dirname(dest), { recursive: true });
        await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
        done++;
      } catch (e) {
        failed.push(`${rel} (${e.message})`);
      }
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return { done, failed };
}

// ---------- main ----------
async function main() {
  console.log(`Importing from ${SITE}\n`);
  const [posts, pages] = [await fetchAll("posts"), await fetchAll("pages")];

  if (!args.keep) {
    await clearMarkdown(POSTS_DIR);
    await clearMarkdown(PAGES_DIR);
  }
  await fs.mkdir(POSTS_DIR, { recursive: true });
  await fs.mkdir(PAGES_DIR, { recursive: true });

  const warnings = [];
  let postCount = 0;
  for (const p of posts) {
    const slug = decodeURIComponent(p.slug).toLowerCase();
    if (EXCLUDE?.test(slug)) continue;
    if (p.content?.protected) {
      warnings.push(`Skipped password-protected post: ${slug}`);
      continue;
    }
    const date = String(p.date).slice(0, 10);
    const body = toMarkdown(p.content?.rendered || "");
    const fm = frontMatter({
      title: decodeEntities(p.title?.rendered || slug),
      date,
      excerpt: excerptOf(p),
      image: featuredImage(p),
    });
    await fs.writeFile(path.join(POSTS_DIR, `${date}-${slug}.md`), fm + body);
    postCount++;
  }

  let pageCount = 0;
  let hiddenCount = 0;
  for (const p of pages) {
    const urlPath = new URL(p.link).pathname.replace(/^\/|\/$/g, "");
    const slug = decodeURIComponent(p.slug).toLowerCase();
    if (!urlPath) continue; // static front page
    if (RESERVED.has(slug) || EXCLUDE?.test(slug)) continue;
    if (p.content?.protected) {
      warnings.push(`Skipped password-protected page: ${slug}`);
      continue;
    }
    if (urlPath.includes("/")) {
      warnings.push(`Child page /${urlPath}/ flattened to /${slug}/`);
    }
    const hidden = HIDE.test(slug);
    if (hidden) hiddenCount++;
    const fm = frontMatter({
      title: decodeEntities(p.title?.rendered || slug),
      description: excerptOf(p).slice(0, 200) || undefined,
      image: featuredImage(p),
      hidden: hidden || undefined,
    });
    await fs.writeFile(path.join(PAGES_DIR, `${slug}.md`), fm + toMarkdown(p.content?.rendered || ""));
    pageCount++;
  }

  console.log(`\nWrote ${postCount} posts and ${pageCount} pages (${hiddenCount} hidden).`);

  if (!args["no-images"]) {
    await collectJsonImageRefs();
    console.log(`Downloading ${uploads.size} images…`);
    const { done, failed } = await downloadImages();
    console.log(`  ${done} images in public/images/uploads`);
    for (const f of failed) warnings.push(`Image failed: ${f}`);
  }

  if (warnings.length) {
    console.log(`\nWarnings:\n  - ${warnings.join("\n  - ")}`);
  }
  console.log("\nDone. Review the changes with `git status`, then run `npm run dev`.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
