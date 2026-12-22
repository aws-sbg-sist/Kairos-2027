'use client';

import React from 'react';
import Image from 'next/image';
import { EVENTOPIA_PARTNER } from '@/lib/config';

export interface EventopiaBrandMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  markOnly?: boolean;
  withSurface?: boolean;
  className?: string;
}

/* Wordmark aspect ratio: 300×100 (exact 3:1).
   Maintains clear space around the logo with appropriate contrast and no alterations. */
const WORDMARK_SIZE_CLASSES = {
  xs: {
    container: 'px-3.5 py-2.5',
    image: 'w-[108px] h-[36px]',
  },
  sm: {
    container: 'px-4 py-3',
    image: 'w-[132px] h-[44px]',
  },
  md: {
    container: 'px-5 py-3.5 sm:px-6 sm:py-4',
    image: 'w-[156px] h-[52px] sm:w-[180px] sm:h-[60px]',
  },
  lg: {
    container: 'px-6 py-4 sm:px-8 sm:py-5',
    image: 'w-[186px] h-[62px] sm:w-[216px] sm:h-[72px]',
  },
} as const;

/* Icon aspect ratio: 160×160 (exact 1:1). */
const ICON_SIZE_CLASSES = {
  xs: {
    container: 'p-2',
    image: 'w-6 h-6',
  },
  sm: {
    container: 'p-2.5',
    image: 'w-8 h-8',
  },
  md: {
    container: 'p-3.5',
    image: 'w-11 h-11',
  },
  lg: {
    container: 'p-4',
    image: 'w-14 h-14',
  },
} as const;

/**
 * Renders the official Eventopia wordmark or icon following https://eventopia.in/branding:
 * - White mark on dark surfaces (Eventopia-Logo-13.png / Eventopia-Logo-14.png)
 * - Purple brand mark on light surfaces (Eventopia-Logo-04.png) or rounded icon (Eventopia-Logo-09.png)
 * - Official files rendered unmodified with balanced clear space and exact aspect ratio.
 */
export const EventopiaBrandMark: React.FC<EventopiaBrandMarkProps> = ({
  size = 'md',
  variant = 'dark',
  markOnly = false,
  withSurface = true,
  className = '',
}) => {
  const isDark = variant === 'dark';
  const { container, image } = markOnly
    ? ICON_SIZE_CLASSES[size]
    : WORDMARK_SIZE_CLASSES[size];

  const src = markOnly
    ? isDark
      ? EVENTOPIA_PARTNER.assets.iconWhitePng
      : EVENTOPIA_PARTNER.assets.iconRoundedPng
    : isDark
      ? EVENTOPIA_PARTNER.assets.wordmarkWhitePng
      : EVENTOPIA_PARTNER.assets.wordmarkBrandPng;

  const surfaceClasses = withSurface
    ? isDark
      ? 'bg-[#160f20] border border-[#E7CDFF]/20 rounded-2xl'
      : 'bg-white border border-slate-200 rounded-2xl'
    : '';

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 select-none ${container} ${surfaceClasses} ${className}`}
    >
      <Image
        unoptimized
        src={src}
        alt="Eventopia.in"
        width={markOnly ? 160 : 300}
        height={markOnly ? 160 : 100}
        className={`block max-w-full object-contain ${image}`}
      />
    </div>
  );
};
