import type { Metadata } from "next";
import { Hero, Intro, LatestPosts, Promos, Services, Testimonials, TextSection } from "@/components/HomePageSections";
import { formatDate, getPosts, home, site } from "@/lib/content";
import { openGraph } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: openGraph({ title: site.title, href: "/" }),
};

export default function HomePage() {
  const latest = getPosts()
    .slice(0, 3)
    .map((p) => ({ title: p.title, href: p.href, excerpt: p.excerpt, image: p.image, dateLabel: formatDate(p.date) }));
  const servicesLink = site.nav.find((n) => /service|pricing/i.test(n.label));

  return (
    <>
      <Hero hero={home.hero} />
      <TextSection section={home.holistic} tinted />
      <Intro intro={home.intro} />
      <TextSection section={home.role} tinted compactTitle />
      <Services services={home.services} link={servicesLink ? { label: "See all services & pricing", href: servicesLink.href } : undefined} />
      <Testimonials items={home.testimonials} />
      <LatestPosts posts={latest} />
      <Promos cookbook={home.cookbook} newsletter={home.newsletter} />
    </>
  );
}
