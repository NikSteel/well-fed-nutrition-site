import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Provider } from "@/components/ui/provider"
import Navigation from "./(common)/navigation";
import type { Viewport } from 'next'
import { BASE_URL } from "./sitemap";
 
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Well Fed Nutrition",
  description: "Well Fed Nutrition with Alexandra Steel, RHNP",
  openGraph: {
    url: BASE_URL,
    type: "website",
    title: "Well Fed Nutrition",
    description: "Well Fed Nutrition with Alexandra Steel, RHNP",
    images: `${BASE_URL}/images/home.webp`,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en">
      <body  className={`${geistSans.variable} ${geistMono.variable}`}>
        <Provider>
          <Navigation />
          {children}
        </Provider>
      </body>
    </html>
  );
}

export const viewport: Viewport = {
  viewportFit: 'cover'
}