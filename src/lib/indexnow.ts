import { getSiteUrl } from '@/lib/site';
import { OG_IMAGE_VERSION } from '@/lib/og';

export const DEFAULT_INDEXNOW_KEY = '8f4c2b9a7e1d4c3b91d4a2e6f0c5b8e1';

export interface PublicSeoRoute {
  path: string;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  lastModified: string; // Genuine content modification date (YYYY-MM-DD)
  images: string[];
}

export function getIndexNowKey(): string {
  return process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY;
}

/**
 * Single source of truth for all public indexable routes shared between
 * sitemap.xml generation and IndexNow submissions.
 * Uses genuine per-route content modification dates rather than build time.
 */
export function getPublicSeoRoutes(): PublicSeoRoute[] {
  const baseUrl = getSiteUrl();
  const ogImage = `${baseUrl}/opengraph-image.png?v=${OG_IMAGE_VERSION}`;
  const arenaImage = `${baseUrl}/assets/visuals/arena-stage.webp`;

  return [
    { path: '/', priority: 1.0, changeFrequency: 'daily', lastModified: '2026-12-19', images: [ogImage, arenaImage] },
    { path: '/register', priority: 0.95, changeFrequency: 'daily', lastModified: '2026-12-19', images: [ogImage] },
    { path: '/about', priority: 0.9, changeFrequency: 'weekly', lastModified: '2026-12-19', images: [ogImage, arenaImage] },
    { path: '/tracks', priority: 0.9, changeFrequency: 'weekly', lastModified: '2026-12-19', images: [ogImage] },
    { path: '/schedule', priority: 0.9, changeFrequency: 'weekly', lastModified: '2026-12-19', images: [arenaImage] },
    { path: '/venue', priority: 0.9, changeFrequency: 'weekly', lastModified: '2026-12-19', images: [arenaImage] },
    { path: '/updates', priority: 0.9, changeFrequency: 'daily', lastModified: '2026-12-18', images: [ogImage] },
    { path: '/rules', priority: 0.85, changeFrequency: 'weekly', lastModified: '2026-12-19', images: [ogImage] },
    { path: '/sponsors', priority: 0.8, changeFrequency: 'weekly', lastModified: '2026-12-18', images: [ogImage] },
    { path: '/press', priority: 0.8, changeFrequency: 'weekly', lastModified: '2026-12-19', images: [ogImage] },
    { path: '/archive', priority: 0.7, changeFrequency: 'monthly', lastModified: '2026-12-19', images: [ogImage] },
    { path: '/archive/2027', priority: 0.75, changeFrequency: 'weekly', lastModified: '2026-12-19', images: [ogImage, arenaImage] },
  ];
}

export function getAllPublicUrls(): string[] {
  const baseUrl = getSiteUrl();
  return getPublicSeoRoutes().map((route) => (route.path === '/' ? `${baseUrl}/` : `${baseUrl}${route.path}`));
}

export async function submitIndexNow(urls?: string[]): Promise<{
  ok: boolean;
  status: number;
  submittedCount: number;
  message: string;
}> {
  const baseUrl = getSiteUrl();
  const host = new URL(baseUrl).host;
  const key = getIndexNowKey();
  const urlList = (urls && urls.length > 0 ? urls : getAllPublicUrls()).map((entry) =>
    entry.startsWith('http') ? entry : `${baseUrl}${entry.startsWith('/') ? '' : '/'}${entry}`
  );

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host,
      key,
      keyLocation: `${baseUrl}/${key}.txt`,
      urlList,
    }),
  });

  const text = await response.text().catch(() => '');
  return {
    ok: response.ok,
    status: response.status,
    submittedCount: urlList.length,
    message: text || (response.ok ? 'Submitted cleanly to IndexNow.' : 'IndexNow submission returned non-2xx status.'),
  };
}
