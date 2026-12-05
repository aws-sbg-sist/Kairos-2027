'use client';

import React, { useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  spotlightColor?: string;
  borderColor?: string;
  enableTilt?: boolean;
  beamBorder?: boolean;
  maxTilt?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
  cursorLabel?: string;
}

const SPRING_CONFIG = { stiffness: 240, damping: 24, mass: 0.45 };

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  contentClassName = '',
  spotlightColor = 'rgba(238, 5, 242, 0.18)',
  borderColor = 'rgba(238, 5, 242, 0.45)',
  enableTilt = true,
  beamBorder = false,
  maxTilt = 6,
  onClick,
  style = {},
  cursorLabel,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const topSweepRef = useRef<HTMLDivElement>(null);
  const glowBorderRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse' || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${px - 260}px, ${py - 260}px, 0)`;
      }

      if (enableTilt && !prefersReducedMotion) {
        const normX = (px / rect.width - 0.5) * 2;
        const normY = (py / rect.height - 0.5) * 2;
        rawRotateX.set(-normY * maxTilt);
        rawRotateY.set(normX * maxTilt);
      }
    },
    [enableTilt, maxTilt, prefersReducedMotion, rawRotateX, rawRotateY]
  );

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse') return;
      if (spotlightRef.current) spotlightRef.current.style.opacity = '1';
      if (glowBorderRef.current) glowBorderRef.current.style.opacity = '1';
      if (topSweepRef.current) {
        topSweepRef.current.style.opacity = '1';
        topSweepRef.current.style.transform = 'scaleX(1)';
      }
      if (enableTilt && !prefersReducedMotion) {
        rawY.set(-3);
      }
    },
    [enableTilt, prefersReducedMotion, rawY]
  );

  const handlePointerLeave = useCallback(() => {
    if (spotlightRef.current) spotlightRef.current.style.opacity = '0';
    if (glowBorderRef.current) glowBorderRef.current.style.opacity = '0';
    if (topSweepRef.current) {
      topSweepRef.current.style.opacity = '0';
      topSweepRef.current.style.transform = 'scaleX(0.25)';
    }
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawY.set(0);
  }, [rawRotateX, rawRotateY, rawY]);

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      onClick={onClick}
      data-cursor-label={cursorLabel}
      style={{
        ...style,
        ...(enableTilt && !prefersReducedMotion
          ? {
              rotateX,
              rotateY,
              y,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : {}),
      }}
      whileTap={onClick && !prefersReducedMotion ? { scale: 0.985 } : undefined}
      className={`relative rounded-2xl overflow-hidden transition-colors duration-300 shadow-lg shadow-black/60 ${
        beamBorder ? 'cyber-beam-border' : ''
      } ${className}`}
    >
      {/* Top Laser Edge Sweep on Hover */}
      <div
        ref={topSweepRef}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] z-30 transition-transform duration-300"
        style={{
          opacity: 0,
          transform: 'scaleX(0.25)',
          background: 'linear-gradient(90deg, transparent 0%, #ee05f2 40%, #38bdf8 60%, transparent 100%)',
        }}
      />

      {/* Radial Mouse Spotlight Effect (pure translate3d — zero gradient re-rasterization) */}
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute top-0 left-0 w-[520px] h-[520px] z-0 transition-opacity duration-300 will-change-transform"
        style={{
          opacity: 0,
          background: `radial-gradient(circle, ${spotlightColor}, rgba(56, 189, 248, 0.06) 45%, transparent 74%)`,
        }}
      />

      {/* Reactive Border Glow */}
      <div
        ref={glowBorderRef}
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: 0,
          border: `1px solid ${borderColor}`,
          boxShadow: `inset 0 0 28px 0 ${spotlightColor}`,
        }}
      />

      {/* Card Body Content */}
      <div className={`relative z-20 h-full min-w-0 ${contentClassName}`}>{children}</div>
    </motion.div>
  );
};
