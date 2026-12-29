This is the public site for Well Fed Nutrition.

## Getting Started

Install nvm, git and your preferred IDE (e.g., VS Code). Install yarn with:

```bash
npm install --global yarn
```

Initialize packages with:

```bash
yarn install
```

To start the development server, run:

```bash
yarn dev
```

Then, open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

To compile the project, run:

```bash
yarn build
```

## Frameworks

To learn more about the frameworks used in this repository, take a look at the following resources:

- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) is a free static site hosting service that allows you to build and host a website directly from a repository on GitHub. The public site is hosted on GitHub pages.
- [Next.js](https://nextjs.org/docs) is an open-source, full-stack React framework that provides building blocks and structure for creating fast, high-performance web applications.  This repo uses the app router and static site generation.
- [Chakra UI](https://chakra-ui.com/docs/components/concepts/overview) is a simple, modular, and accessible component library for React that allows developers to build modern, responsive web applications quickly.  This repo uses Chakra components as the primary style library/framework.
- [Next Image Export Optimizer](https://github.com/Niels-IO/next-image-export-optimizer) is a third-party library that enables image optimization at build time. All image files in the "/public/images" directory will be processed when you run "yarn build" to create optimized file sizes and blurred placeholder images in the "./generated" folder (relative to the original image location).
- [Image Magick](https://imagemagick.org/#gsc.tab=0) can be used to convert from jpg or heic files into webp files by running a command such as "magick mogrify -format webp *.jpg" or "magick mogrify -format webp *.HEIC".
- [Formspree](https://formspree.io/) is currently used for form processing, but in the future we will likely switch to directus or a custom backend api.

## Dev Containers

You can run this repository inside a dev container.  However, for fast reload on save, it's better to install nvm and yarn and then run the repository locally instead.

# Well Fed Nutrition: static site

The wellfednutrition.ca rebuild: **Next.js 15 (static export) + Chakra UI v3**, hosted free on **GitHub Pages**, with content edited in **Pages CMS**. No WordPress, no server, no plugins to update.

```
content/
  site.json        site name, menu, email, social links, contact-form endpoint
  home.json        homepage sections (banner, services, testimonials, promos)
  pages/*.md       one file per page: about.md -> /about/
  posts/*.md       one file per post: 2025-08-28-slug.md -> /2025/08/28/slug/
public/images/uploads/   images (same folder layout as wp-content/uploads)
scripts/import-wordpress.mjs   one-time importer from the live WordPress site
.pages.yml       Pages CMS editor configuration
.github/workflows/deploy.yml   builds and deploys on every push to main
```

Old WordPress URLs (`/about/`, `/a-homepage-section/`, `/blog/page/2/`, `/2025/08/28/the-case-for-processed-foods/`) keep working, so existing links and search rankings carry over.

## 1. Import the content (once, on your computer)

Requires Node 20+.

```bash
npm install
npm run import
```

This reads the public WordPress REST API on wellfednutrition.ca, writes every post and page as markdown into `content/`, and downloads every referenced image into `public/images/uploads/`. It replaces the placeholder pages that ship with the project.

- The **3-Day Meal Plan Recipes** pages are imported as `hidden: true`. They still work at their old URLs but are left out of the sitemap and marked noindex. Change this with `--hide="regex"`, or skip them entirely with `--exclude="meal-plan"`.
- Password-protected posts and pages are skipped and listed in the warnings.
- The WordPress contact form (WPForms) is removed from the page body. The new contact form is described in step 4.

Then preview locally:

```bash
npm run dev        # http://localhost:3000
npm run build      # writes the static site to ./out
```

**Before going live, check the homepage testimonials in `content/home.json`.** The quotes there are shortened excerpts from the current site. Paste the full text from WordPress (or edit them later in Pages CMS).

## 2. Push to GitHub

```bash
git init && git add -A && git commit -m "Migrate Well Fed Nutrition from WordPress"
git branch -M main
git remote add origin git@github.com:<you>/wellfednutrition.git
git push -u origin main
```

Commit the `package-lock.json` that `npm install` created so CI builds are reproducible.

In the repo, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**. The first push runs the workflow and publishes the site.

## 3. Point the domain

`public/CNAME` and the **Site URL** in `content/site.json` are currently set to the test domain, `wellfedtest.niksteel.com`. To launch on the real domain, change both (and the root `CNAME`) to `wellfednutrition.ca`, turn off **Hide from search engines** (`blockIndexing` in `content/site.json`), then:

1. In **Settings → Pages**, enter `wellfednutrition.ca` as the custom domain.
2. At the domain registrar, replace the WordPress host records:
   - Apex `wellfednutrition.ca`: four `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (optionally `AAAA` → `2606:50c0:8000::153`, `…8001::153`, `…8002::153`, `…8003::153`)
   - `www`: `CNAME` → `<you>.github.io`
3. Once the certificate is issued, tick **Enforce HTTPS**.
4. Keep the WordPress hosting until you've checked the new site. Then cancel it.

If the site email (`wellfedyqg@gmail.com`) is Gmail, changing DNS won't affect it. If any `MX` records exist for the domain, leave them alone.

## 4. Contact form

GitHub Pages can't process form submissions, so the form posts to a form service. [Formspree](https://formspree.io) has a free tier:

1. Create a form in Formspree that sends to wellfedyqg@gmail.com.
2. In Pages CMS go to **Site settings → Contact form endpoint**, paste the `https://formspree.io/f/…` URL and save.

Until an endpoint is set, the contact page shows an "Email" button instead of the form.

## 5. Editing with Pages CMS

1. Go to [app.pagescms.org](https://app.pagescms.org), sign in with GitHub and install the Pages CMS GitHub app on this repo.
2. Open the repo. The sidebar shows **Blog & Recipes**, **Pages**, **Homepage** and **Site settings**.
3. Add Alex as a collaborator, either on the GitHub repo or by inviting her by email from Pages CMS (no GitHub account needed).

Every save is a commit to `main`. The site rebuilds and goes live in about 1–2 minutes.

Tips:
- A new post's URL comes from its date and title. Renaming a post's file after publishing changes its URL.
- Tick **Draft** to keep a post off the site while you work on it.
- Images uploaded in the CMS go to `public/images/uploads/`.

## Customizing the design

- Colours and fonts: `src/theme.ts` (sage / gold / oat palettes; Lora + Figtree from Google Fonts).
- Homepage layout: `src/components/HomePageSections.tsx`.
- Post and page layout: `src/components/Article.tsx`, `src/components/Prose.tsx`.
