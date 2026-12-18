import type { MetadataRoute } from 'next';
import { PROFILE } from '@/data/profile';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — Software Engineer`,
    short_name: 'Avishek Das',
    description: PROFILE.about,
    start_url: '/',
    display: 'standalone',
    background_color: '#F6F5F0',
    theme_color: '#0C0D0C',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
