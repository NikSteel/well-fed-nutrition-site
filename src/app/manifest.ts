import { MetadataRoute } from 'next'
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Well Fed Nutrition',
        short_name: "Well Fed",
        description: "Well Fed Nutrition with Alexandra Steel, RHNP",
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        icons: [
            {
                "src": "/logos/icon-192.png",
                "sizes": "192x192",
                "type": "image/png",
                "purpose": "maskable"
            },
            {
                "src": "/logos/icon-512.png",
                "sizes": "512x512",
                "type": "image/png",
                "purpose": "maskable"
            },
        ],
    }
}