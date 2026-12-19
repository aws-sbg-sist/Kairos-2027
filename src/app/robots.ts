import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';

// Keep private/utility endpoints out of search indexes while allowing all public event pages.
const DISALLOWED_PATHS = ['/api/', '/admin/', '/portal/'];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: [
      // Traditional search engine crawlers
      { userAgent: 'Googlebot', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'Bingbot', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'Applebot', allow: '/', disallow: DISALLOWED_PATHS },
      // AI search & answer-engine retrieval crawlers (distinct from model-training opt-ins)
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'PerplexityBot', allow: '/', disallow: DISALLOWED_PATHS },
      { userAgent: 'Claude-SearchBot', allow: '/', disallow: DISALLOWED_PATHS },
      // Default rule for all other legitimate crawlers
      { userAgent: '*', allow: '/', disallow: DISALLOWED_PATHS },
    ],
    host: baseUrl,
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
