'use client';

import React from 'react';
import Image from 'next/image';
import { PROXC_PARTNER } from '@/lib/config';

export interface ProXCBrandMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  markOnly?: boolean;
  withSurface?: boolean;
  className?: string;
}

/* Wordmark aspect ratio: 1000×241 (~4.149:1). Minimum width on screen: 96px.
   Clear space around the wordmark >= side of hollow square in mark (~25% of height). */
const WORDMARK_SIZE_CLASSES = {
  xs: {
    container: 'px-3.5 py-3',
    image: 'w-[100px] h-[24px]',
  },
  sm: {
    container: 'px-4 py-3.5',
    image: 'w-[132px] h-[32px]',
  },
  md: {
    container: 'px-5 py-4 sm:px-6 sm:py-5',
    image: 'w-[158px] h-[38px] sm:w-[186px] sm:h-[45px]',
  },
  lg: {
    container: 'px-6 py-5 sm:px-8 sm:py-6',
    image: 'w-[190px] h-[46px] sm:w-[228px] sm:h-[55px]',
  },
} as const;

/* Monogram aspect ratio: 1:1. Minimum size on screen: 24px. */
const MONOGRAM_SIZE_CLASSES = {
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
 * Renders the official PROXC wordmark or monogram following the PROXC brand kit:
 * - Dark ground: #141313 ink surface with white wordmark & color ASCII 'x'
 * - Light ground: #FAFAFA off-white surface with ink wordmark & color ASCII 'x'
 * - Preserves clear space >= x around the mark; no shadows, glows, stretching, or recoloring.
 */
export const ProXCBrandMark: React.FC<ProXCBrandMarkProps> = ({
  size = 'md',
  variant = 'dark',
  markOnly = false,
  withSurface = true,
  className = '',
}) => {
  const isDark = variant === 'dark';
  const { container, image } = markOnly
    ? MONOGRAM_SIZE_CLASSES[size]
    : WORDMARK_SIZE_CLASSES[size];

  const src = markOnly
    ? PROXC_PARTNER.assets.monogramPng
    : isDark
      ? PROXC_PARTNER.assets.wordmarkDarkPng
      : PROXC_PARTNER.assets.wordmarkLightPng;

  const surfaceClasses = withSurface
    ? isDark
      ? 'bg-[#141313] border border-white/15 rounded-2xl'
      : 'bg-[#FAFAFA] border border-slate-200 rounded-2xl'
    : '';

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 select-none ${container} ${surfaceClasses} ${className}`}
    >
      <Image
        unoptimized
        src={src}
        alt="PROXC"
        width={markOnly ? 512 : 1000}
        height={markOnly ? 512 : 241}
        className={`block max-w-full object-contain ${image}`}
      />
    </div>
  );
};
