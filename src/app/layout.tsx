import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Figtree } from "next/font/google";
import { Provider } from "@/components/Provider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/content";

const heading = Fraunces({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.description,
  openGraph: { siteName: site.title, type: "website", locale: "en_CA" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  icons: site.logo ? { icon: site.logo } : undefined,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <Provider>
          <SiteHeader title={site.title} logo={site.logo} nav={site.nav} />
          <main id="content" style={{ minHeight: "60vh" }}>
            {children}
          </main>
          <SiteFooter
            title={site.title}
            description={site.description}
            email={site.email}
            nav={site.nav}
            social={site.social}
          />
        </Provider>
      </body>
    </html>
  );
}
