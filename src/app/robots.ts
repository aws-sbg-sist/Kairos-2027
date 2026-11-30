import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/dashboard', '/portal/', '/judging', '/login', '/auth/', '/csat'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
