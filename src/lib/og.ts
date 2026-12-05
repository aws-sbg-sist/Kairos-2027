import type { Metadata } from 'next';
import { getSiteUrl } from './site';

export const OG_IMAGE_VERSION = '202702';

export function compactShareText(text: string, maxLength = 115): string {
  const clean = text.trim().replace(/\s+/g, ' ');
  if (clean.length <= maxLength) return clean;
  const slice = clean.slice(0, maxLength - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > 40 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,:;.\-–—…\s]+$/, '')}…`;
}

export interface ShareMetadataOptions {
  path: string;
  title: string;
  description: string;
  alt: string;
  type?: 'website' | 'article';
}

/**
 * Generates consistent, WhatsApp- and social-ready Open Graph & Twitter link preview metadata.
 * - Primary image uses a <100 KB 1200x630 JPEG (/og-whatsapp.jpg) for instant WhatsApp mobile/web unfurling,
 *   paired with an <200 KB PNG fallback (/opengraph-image.png).
 * - Explicit og:image:secure_url, og:image:type, width, height, and compact <=115ch descriptions
 *   prevent preview truncation or missing thumbnails when any URL is pasted anywhere.
 */
export function buildShareMetadata({
  path,
  title,
  description,
  alt,
  type = 'website',
}: ShareMetadataOptions): Pick<Metadata, 'openGraph' | 'twitter'> {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+/, '')}`;
  const fullUrl = normalizedPath === '/' ? `${siteUrl}/` : `${siteUrl}${normalizedPath}`;
  const whatsappImg = `${siteUrl}/og-whatsapp.jpg?v=${OG_IMAGE_VERSION}`;
  const pngImg = `${siteUrl}/opengraph-image.png?v=${OG_IMAGE_VERSION}`;
  const shortDesc = compactShareText(description, 115);

  return {
    openGraph: {
      title,
      description: shortDesc,
      url: fullUrl,
      siteName: 'KAIROS 2027',
      locale: 'en_IN',
      type,
      images: [
        {
          url: whatsappImg,
          secureUrl: whatsappImg,
          type: 'image/jpeg',
          width: 1200,
          height: 630,
          alt,
        },
        {
          url: pngImg,
          secureUrl: pngImg,
          type: 'image/png',
          width: 1200,
          height: 630,
          alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: shortDesc,
      images: [whatsappImg],
    },
  };
}
