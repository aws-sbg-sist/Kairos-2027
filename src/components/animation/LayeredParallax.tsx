'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export const LayeredParallax: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3ARef = useRef<HTMLDivElement>(null);
  const layer3BRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let scrollY = window.scrollY;
    let mouseX = 0;
    let mouseY = 0;
    let rafId = 0;

    const applyTransforms = () => {
      rafId = 0;
      const l1Y = scrollY * 0.08;
      const l1MX = mouseX * 8;
      const l1MY = mouseY * 8;
      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(${l1MX.toFixed(1)}px, ${(l1Y + l1MY).toFixed(1)}px, 0)`;
      }

      const l2Y = scrollY * 0.18;
      const l2MX = mouseX * 16;
      const l2MY = mouseY * 16;
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${(-l2MX).toFixed(1)}px, ${(l2Y - l2MY).toFixed(1)}px, 0)`;
      }

      const l3Y = scrollY * 0.32;
      const l3MX = mouseX * 24;
      const l3MY = mouseY * 24;
      if (layer3ARef.current) {
        layer3ARef.current.style.transform = `translate3d(${l3MX.toFixed(1)}px, ${(l3Y + l3MY).toFixed(1)}px, 0)`;
      }
      if (layer3BRef.current) {
        layer3BRef.current.style.transform = `translate3d(${(-l3MX).toFixed(1)}px, ${(l3Y * 0.8).toFixed(1)}px, 0)`;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(applyTransforms);
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
      if (scrollY > window.innerHeight * 1.2) return;
      schedule();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (scrollY > window.innerHeight * 1.2) return;
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      schedule();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
    >
      {/* LAYER 1 (Deep Space: Hex Grid & Distant Stars) */}
      <div
        ref={layer1Ref}
        className="absolute inset-0 opacity-25 will-change-transform"
        style={{
          backgroundImage: `radial-gradient(rgba(118, 48, 217, 0.18) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* LAYER 2 (Mid-Ground: Astrolabe Vector Rings & Coordinates) */}
      <div
        ref={layer2Ref}
        className="absolute top-1/4 right-5 sm:right-20 w-[420px] h-[420px] opacity-20 will-change-transform"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full text-purple-400 animate-orbit-spin">
          <circle
            cx="200"
            cy="200"
            r="180"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 12"
          />
          <circle
            cx="200"
            cy="200"
            r="140"
            fill="none"
            stroke="rgba(238, 5, 242, 0.4)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <line
            x1="20"
            y1="200"
            x2="380"
            y2="200"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="0.8"
          />
          <line
            x1="200"
            y1="20"
            x2="200"
            y2="380"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      {/* LAYER 3 (Foreground: Pure Soft Radial Nebula Clusters — zero GPU blur pass) */}
      <div
        ref={layer3ARef}
        className="absolute -top-20 left-10 w-[550px] h-[550px] rounded-full opacity-70 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(238, 5, 242, 0.16) 0%, rgba(118, 48, 217, 0.1) 42%, transparent 72%)',
        }}
      />

      <div
        ref={layer3BRef}
        className="absolute bottom-10 right-1/3 w-[450px] h-[450px] rounded-full opacity-60 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(118, 48, 217, 0.1) 45%, transparent 72%)',
        }}
      />
    </div>
  );
};
