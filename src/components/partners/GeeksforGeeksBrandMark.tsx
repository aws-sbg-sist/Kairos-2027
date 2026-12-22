'use client';

import React from 'react';
import Image from 'next/image';
import { GEEKSFORGEEKS_PARTNER } from '@/lib/config';

export interface GeeksforGeeksBrandMarkProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  withSurface?: boolean;
  className?: string;
}

/* Official GeeksforGeeks Classroom Program square logo: 640×640 (exact 1:1).
   Background matches the asset's #fcf0d6 surface; image rendered unmodified. */
const SIZE_CLASSES = {
  xs: {
    container: 'w-[72px] h-[72px] p-1',
    image: 'w-full h-full',
  },
  sm: {
    container: 'w-[88px] h-[88px] p-1.5',
    image: 'w-full h-full',
  },
  md: {
    container: 'w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] p-1.5',
    image: 'w-full h-full',
  },
  lg: {
    container: 'w-[120px] h-[120px] sm:w-[136px] sm:h-[136px] p-2',
    image: 'w-full h-full',
  },
} as const;

export const GeeksforGeeksBrandMark: React.FC<GeeksforGeeksBrandMarkProps> = ({
  size = 'md',
  withSurface = true,
  className = '',
}) => {
  const { container, image } = SIZE_CLASSES[size];
  const surfaceClasses = withSurface
    ? 'bg-[#fcf0d6] border border-[#1e956c]/35 rounded-2xl overflow-hidden'
    : 'overflow-hidden';

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 select-none ${container} ${surfaceClasses} ${className}`}
    >
      <Image
        unoptimized
        src={GEEKSFORGEEKS_PARTNER.assets.logoJpg}
        alt="GeeksforGeeks Classroom Program"
        width={640}
        height={640}
        className={`block object-contain ${image}`}
      />
    </div>
  );
};
