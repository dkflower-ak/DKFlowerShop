import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DK Flower Shop | Flowers & Decoration, Delhi Cantt',
    short_name: 'DK Flowers',
    description: 'Flower shop, same-day flower delivery, decoration and wholesale florist in Delhi Cantt.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#9B1B30',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/logo-mark.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  };
}
