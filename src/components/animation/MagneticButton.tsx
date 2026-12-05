'use client';

import React, { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  pullStrength?: number;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseEnter?: () => void;
  hapticFeedback?: boolean;
  soundFeedback?: boolean;
}

const SPRING_CONFIG = { stiffness: 280, damping: 24, mass: 0.45 };

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  pullStrength = 10,
  onClick,
  onMouseEnter,
  hapticFeedback = true,
  soundFeedback = true,
}) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  const handleMouseMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse' || prefersReducedMotion || !buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      rawX.set(((e.clientX - centerX) / (rect.width / 2)) * pullStrength);
      rawY.set(((e.clientY - centerY) / (rect.height / 2)) * pullStrength);
    },
    [pullStrength, prefersReducedMotion, rawX, rawY]
  );

  const handleMouseEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse') return;
      if (soundFeedback) sound?.playHover();
      if (hapticFeedback) haptics?.light();
      onMouseEnter?.();
    },
    [hapticFeedback, onMouseEnter, soundFeedback]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (soundFeedback) sound?.playClick();
      if (hapticFeedback) haptics?.medium();
      onClick?.(e);
    },
    [hapticFeedback, onClick, soundFeedback]
  );

  return (
    <motion.div
      ref={buttonRef}
      onPointerMove={handleMouseMove}
      onPointerEnter={handleMouseEnter}
      onPointerLeave={handleMouseLeave}
      onClick={handleClick}
      style={prefersReducedMotion ? undefined : { x, y }}
      whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
      whileTap={prefersReducedMotion ? {} : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.4 }}
      className={`inline-block cursor-pointer select-none ${className}`}
    >
      {children}
    </motion.div>
  );
};
