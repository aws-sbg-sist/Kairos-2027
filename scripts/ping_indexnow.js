#!/usr/bin/env node
/**
 * Submits all public KAIROS 2027 sitemap URLs to Bing / IndexNow after deployment.
 * Reads live URLs from https://www.kairos2027.in/sitemap.xml (or custom base URL arg).
 */
const baseUrl = (process.argv[2] || process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kairos2027.in').replace(/\/$/, '');
const key = process.env.INDEXNOW_KEY || '8f4c2b9a7e1d4c3b91d4a2e6f0c5b8e1';

async function main() {
  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${baseUrl}/sitemap.xml: HTTP ${sitemapRes.status}`);
  }
  const xml = await sitemapRes.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  const host = new URL(baseUrl).host;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host,
      key,
      keyLocation: `${baseUrl}/${key}.txt`,
      urlList: urls,
    }),
  });

  const body = await res.text().catch(() => '');
  console.log(`IndexNow response: HTTP ${res.status} (${urls.length} URLs) ${body}`);
  if (!res.ok) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
