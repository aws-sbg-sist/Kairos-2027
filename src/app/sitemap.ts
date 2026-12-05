import { MetadataRoute } from 'next';
import { PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();
  const heroImage = `${baseUrl}/assets/kairos-hero-banner.png?v=2027`;
  const ogImage = `${baseUrl}/assets/og-image.png`;

  const publicRoutes = [
    { path: '', priority: 1.0, changeFrequency: 'daily' as const, images: [heroImage, ogImage] },
    { path: '/register', priority: 0.95, changeFrequency: 'daily' as const, images: [ogImage] },
    { path: '/tracks', priority: 0.9, changeFrequency: 'weekly' as const, images: [ogImage] },
    ...PROBLEM_STATEMENTS.map((ps) => ({
      path: `/tracks/${ps.id.toLowerCase()}`,
      priority: 0.85,
      changeFrequency: 'weekly' as const,
      images: [ogImage],
    })),
    { path: '/schedule', priority: 0.9, changeFrequency: 'weekly' as const, images: [heroImage] },
    { path: '/rules', priority: 0.8, changeFrequency: 'weekly' as const, images: [ogImage] },
    { path: '/sponsors', priority: 0.8, changeFrequency: 'weekly' as const, images: [ogImage] },
    { path: '/stage', priority: 0.7, changeFrequency: 'daily' as const, images: [ogImage] },
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    images: route.images,
  }));
}
