import { MetadataRoute } from 'next';
import { getPublicSeoRoutes } from '@/lib/indexnow';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  return getPublicSeoRoutes().map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.images,
  }));
}
