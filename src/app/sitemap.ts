import { _navItems } from '@/data/navigation';
import type { MetadataRoute } from 'next'
export const dynamic = "force-static";

export const BASE_URL = "https://wellfednutrition.ca";
export default function sitemap(): MetadataRoute.Sitemap {
    const main: MetadataRoute.Sitemap = [{
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 1.0,
        images: [`${BASE_URL}/images/home.webp`]
    }
    ];
    const pages: MetadataRoute.Sitemap = _navItems
        .filter((page) => page.submenu == null)
        .map((page) => {
            return {
                url: BASE_URL + page.href,
                lastModified: new Date(),
                changeFrequency: page.changes,
                priority: page.priority,
            };
        });
    const subPages: MetadataRoute.Sitemap = _navItems
        .filter((page) => page.submenu != null)
        .map((page) => page.submenu!
            .map((subPage) => {
                return {
                    url: BASE_URL + subPage.href,
                    lastModified: new Date(),
                    changeFrequency: subPage.changes,
                    priority: subPage.priority
                };
            })
        ).reduce((a, b) => a.concat(b), []);
    return [...main, ...pages, ...subPages];
}
