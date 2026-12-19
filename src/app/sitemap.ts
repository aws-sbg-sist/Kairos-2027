import { MetadataRoute } from 'next';
import { getPublicSeoRoutes } from '@/lib/indexnow';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  return getPublicSeoRoutes().map((route) => ({
    url: route.path === '/' ? `${baseUrl}/` : `${baseUrl}${route.path}`,
    lastModified: new Date(`${route.lastModified}T00:00:00+05:30`),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.images,
  }));
}
