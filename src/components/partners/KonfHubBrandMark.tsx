'use client';

import React from 'react';
import Image from 'next/image';
import { KONFHUB_PARTNER } from '@/lib/config';

export interface KonfHubBrandMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  withSurface?: boolean;
  className?: string;
}

const DARK_SIZE_CLASSES = {
  xs: {
    container: 'px-3 py-1',
    image: 'w-[96px] h-[48px]',
  },
  sm: {
    container: 'px-4 py-1.5',
    image: 'w-[128px] h-[64px]',
  },
  md: {
    container: 'px-4 py-2 sm:px-5',
    image: 'w-[148px] h-[74px] sm:w-[168px] sm:h-[84px]',
  },
  lg: {
    container: 'px-5 py-2 sm:px-7 sm:py-3',
    image: 'w-[172px] h-[86px] sm:w-[208px] sm:h-[104px]',
  },
} as const;

const LIGHT_SIZE_CLASSES = {
  xs: {
    container: 'px-3.5 py-2.5',
    image: 'w-[106px] h-[28px]',
  },
  sm: {
    container: 'px-4 py-3',
    image: 'w-[132px] h-[35px]',
  },
  md: {
    container: 'px-5 py-3.5',
    image: 'w-[152px] h-[40px] sm:w-[178px] sm:h-[47px]',
  },
  lg: {
    container: 'px-6 py-4',
    image: 'w-[180px] h-[48px] sm:w-[216px] sm:h-[57px]',
  },
} as const;

/**
 * Renders the official KonfHub SVG logo mark on dark or light surfaces
 * with balanced clear space matching KonfHub's brand assets.
 */
export const KonfHubBrandMark: React.FC<KonfHubBrandMarkProps> = ({
  size = 'md',
  variant = 'dark',
  withSurface = true,
  className = '',
}) => {
  const isDark = variant === 'dark';
  const { container, image } = isDark ? DARK_SIZE_CLASSES[size] : LIGHT_SIZE_CLASSES[size];
  const src = isDark ? KONFHUB_PARTNER.assets.logoWhiteSvg : KONFHUB_PARTNER.assets.logoBrandSvg;

  const surfaceClasses = withSurface
    ? isDark
      ? 'bg-[#08080c] border border-white/15 rounded-2xl shadow-lg shadow-black/50'
      : 'bg-white border border-slate-200 rounded-2xl shadow-sm'
    : '';

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 select-none ${container} ${surfaceClasses} ${className}`}
    >
      <Image
        unoptimized
        src={src}
        alt="KonfHub"
        width={isDark ? 180 : 189}
        height={isDark ? 90 : 50}
        className={`block max-w-full object-contain ${image}`}
      />
    </div>
  );
};
