import { Hero, Intro, LatestPosts, Promos, Services, Testimonials } from "@/components/HomeSections";
import { formatDate, getPosts, home, site } from "@/lib/content";

export default function HomePage() {
  const latest = getPosts()
    .slice(0, 3)
    .map((p) => ({ title: p.title, href: p.href, excerpt: p.excerpt, image: p.image, dateLabel: formatDate(p.date) }));
  const servicesLink = site.nav.find((n) => /service|pricing/i.test(n.label));

  return (
    <>
      <Hero hero={home.hero} />
      <Services services={home.services} link={servicesLink ? { label: "See all services & pricing", href: servicesLink.href } : undefined} />
      <Intro intro={home.intro} />
      <Testimonials items={home.testimonials} />
      <LatestPosts posts={latest} />
      <Promos cookbook={home.cookbook} newsletter={home.newsletter} />
    </>
  );
}
