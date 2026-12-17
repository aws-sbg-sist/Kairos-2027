'use client';

import React from 'react';
import Image from 'next/image';
import { ELEVENLABS_SPONSOR } from '@/lib/config';

export interface ElevenLabsBrandMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  withSurface?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  xs: {
    container: 'p-[14px]',
    image: 'w-[108px] h-[14px]',
  },
  sm: {
    container: 'p-[18px]',
    image: 'w-[139px] h-[18px]',
  },
  md: {
    container: 'p-[20px] sm:p-[24px]',
    image: 'w-[154px] h-[20px] sm:w-[185px] sm:h-[24px]',
  },
  lg: {
    container: 'p-[24px] sm:p-[30px]',
    image: 'w-[185px] h-[24px] sm:w-[231px] sm:h-[30px]',
  },
} as const;

/**
 * Renders the official ElevenLabs wordmark following the brand guidelines
 * at https://elevenlabs.io/brand:
 * - Uses the white SVG on dark backgrounds and black SVG on light backgrounds.
 * - Enforces unobstructed minimum clear space equal to the logo's height on all sides.
 */
export const ElevenLabsBrandMark: React.FC<ElevenLabsBrandMarkProps> = ({
  size = 'md',
  variant = 'dark',
  withSurface = true,
  className = '',
}) => {
  const { container, image } = SIZE_CLASSES[size];
  const src =
    variant === 'dark'
      ? ELEVENLABS_SPONSOR.assets.logoWhiteSvg
      : ELEVENLABS_SPONSOR.assets.logoBlackSvg;

  const surfaceClasses = withSurface
    ? variant === 'dark'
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
        alt="ElevenLabs"
        width={694}
        height={90}
        className={`block max-w-full object-contain ${image}`}
      />
    </div>
  );
};
