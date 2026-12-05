import { TECHNICAL_TRACKS } from '@/lib/config';
import { PROBLEM_STATEMENTS } from '@/lib/problem-statements';
import { getSiteUrl } from '@/lib/site';

export const DEFAULT_INDEXNOW_KEY = '8f4c2b9a7e1d4c3b91d4a2e6f0c5b8e1';

export interface PublicSeoRoute {
  path: string;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  images: string[];
}

export function getIndexNowKey(): string {
  return process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY;
}

/**
 * Single source of truth for all public indexable routes shared between
 * sitemap.xml generation and IndexNow submissions.
 */
export function getPublicSeoRoutes(): PublicSeoRoute[] {
  const baseUrl = getSiteUrl();
  const heroImage = `${baseUrl}/assets/kairos-hero-banner.png?v=2027`;
  const ogImage = `${baseUrl}/assets/og-image.png`;

  return [
    { path: '', priority: 1.0, changeFrequency: 'daily', images: [heroImage, ogImage] },
    { path: '/register', priority: 0.95, changeFrequency: 'daily', images: [ogImage] },
    { path: '/venue', priority: 0.9, changeFrequency: 'weekly', images: [heroImage, ogImage] },
    { path: '/updates', priority: 0.9, changeFrequency: 'daily', images: [ogImage] },
    { path: '/tracks', priority: 0.9, changeFrequency: 'weekly', images: [ogImage] },
    ...TECHNICAL_TRACKS.map((track) => ({
      path: `/tracks/${track.id}`,
      priority: 0.85,
      changeFrequency: 'weekly' as const,
      images: [ogImage],
    })),
    ...PROBLEM_STATEMENTS.map((ps) => ({
      path: `/tracks/${ps.id.toLowerCase()}`,
      priority: 0.85,
      changeFrequency: 'weekly' as const,
      images: [ogImage],
    })),
    { path: '/schedule', priority: 0.9, changeFrequency: 'weekly', images: [heroImage] },
    { path: '/rules', priority: 0.85, changeFrequency: 'weekly', images: [ogImage] },
    { path: '/sponsors', priority: 0.8, changeFrequency: 'weekly', images: [ogImage] },
    { path: '/stage', priority: 0.7, changeFrequency: 'daily', images: [ogImage] },
  ];
}

export function getAllPublicUrls(): string[] {
  const baseUrl = getSiteUrl();
  return getPublicSeoRoutes().map((route) => `${baseUrl}${route.path}`);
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
