import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Izky',
    short_name: 'Izky',
    description:
      'Frontend engineer. I design and build web apps, small experiments with hardware, video and drawing.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1C1C1C',
    theme_color: '#1C1C1C',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    scope: '/',
    orientation: 'portrait',
  };
}
