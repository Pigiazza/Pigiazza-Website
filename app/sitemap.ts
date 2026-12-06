import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';

export const dynamic = 'force-static';

const SITE = 'https://pigiazza.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const images = [
    `${SITE}/og.png`,
    `${SITE}/profile-icon.png`,
    ...projects.flatMap((p) => (p.image ? [`${SITE}${p.image}`] : [])),
  ];
  return [
    {
      url: `${SITE}/`,
      // Stamped at build time, so every deploy tells search engines the page changed.
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      images,
    },
  ];
}
