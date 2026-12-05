'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { HourglassLiveSand } from './HourglassLiveSand';
import { sound } from '@/lib/audio';
import { haptics } from '@/lib/haptics';

export const Logo25DAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const glintRef = useRef<HTMLDivElement>(null);
  const [flipAngle, setFlipAngle] = useState(0);

  const isFlipped = (flipAngle / 180) % 2 !== 0;

  const handleFlip = useCallback(() => {
    setFlipAngle((prev) => prev + 180);
    sound?.playClick();
    if (haptics) {
      haptics.light();
    }
  }, []);

  const applyTilt = useCallback((tiltX: number, tiltY: number, hovering: boolean) => {
    if (stageRef.current) {
      if (hovering) {
        stageRef.current.classList.remove('animate-float-slow');
        stageRef.current.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      } else {
        stageRef.current.classList.add('animate-float-slow');
        stageRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
      }
    }
    if (shadowRef.current) {
      const sx = hovering ? -tiltY * 1.5 : 0;
      const sy = hovering ? tiltX * 1.5 + 20 : 20;
      shadowRef.current.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(0.92)`;
    }
    if (glintRef.current) {
      if (hovering) {
        glintRef.current.style.opacity = '0.65';
        glintRef.current.style.background = `radial-gradient(circle at ${(50 + tiltY * 1.4).toFixed(1)}% ${(50 - tiltX * 1.4).toFixed(1)}%, rgba(255, 255, 255, 0.38) 0%, rgba(56, 189, 248, 0.14) 35%, transparent 70%)`;
      } else {
        glintRef.current.style.opacity = '0';
      }
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      applyTilt(-y * 24, x * 24, true);
    },
    [applyTilt]
  );

  const handleMouseLeave = useCallback(() => {
    applyTilt(0, 0, false);
  }, [applyTilt]);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (!containerRef.current || e.touches.length === 0) return;
      const touch = e.touches[0];
      const rect = containerRef.current.getBoundingClientRect();
      const x = (touch.clientX - rect.left) / rect.width - 0.5;
      const y = (touch.clientY - rect.top) / rect.height - 0.5;
      applyTilt(-y * 20, x * 20, true);
    },
    [applyTilt]
  );

  const handleTouchEnd = useCallback(() => {
    applyTilt(0, 0, false);
  }, [applyTilt]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full aspect-square max-w-[420px] sm:max-w-[480px] mx-auto flex items-center justify-center cursor-crosshair select-none"
      style={{ perspective: '1100px' }}
      title="KAIROS 2027 Hourglass — move cursor to tilt"
    >
      {/* 2.5D Rotating & Tilting Stage */}
      <div
        ref={stageRef}
        className="relative w-full h-full flex items-center justify-center transition-transform duration-200 ease-out reticle-frame animate-float-slow will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'rotateX(0deg) rotateY(0deg)',
        }}
      >
        {/* Subtle Horizontal Laser Scan Beam */}
        <div className="laser-scan-beam" />

        {/* LAYER 0: Deep Ambient Glow & Radial Diffusion (Pure Soft Gradient, zero GPU blur filter) */}
        <div
          className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full opacity-55 pointer-events-none"
          style={{
            transform: 'translateZ(-60px)',
            background:
              'radial-gradient(circle, rgba(238, 5, 242, 0.35) 0%, rgba(118, 48, 217, 0.22) 38%, rgba(5, 17, 242, 0.1) 62%, transparent 76%)',
          }}
        />

        {/* LAYER 1: Astrolabe Degree Dial & Technical Caliper Grid */}
        <div
          className="absolute w-64 h-64 sm:w-80 sm:h-80 pointer-events-none animate-[spin_50s_linear_infinite] will-change-transform"
          style={{
            transform: 'translateZ(-30px)',
          }}
        >
          <svg viewBox="0 0 400 400" className="w-full h-full opacity-35 text-[#7630d9]">
            <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="165" fill="none" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.5" />
            <circle cx="200" cy="200" r="135" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="16 32" />
            <text x="200" y="24" fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="middle">000°</text>
            <text x="382" y="204" fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="middle">090°</text>
            <text x="200" y="386" fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="middle">180°</text>
            <text x="18" y="204" fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="middle">270°</text>
          </svg>
        </div>

        {/* LAYER 2: 2.5D Planetary Celestial Orbit Ring */}
        <div
          className="absolute w-80 h-80 sm:w-96 sm:h-96 pointer-events-none"
          style={{
            transform: 'translateZ(5px) rotateX(68deg) rotateY(-16deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="w-full h-full rounded-full border border-purple-500/40 shadow-[0_0_20px_rgba(118,48,217,0.35)] relative animate-orbit-spin will-change-transform">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-aws-orange shadow-[0_0_14px_var(--aws-orange)] flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#0511f2] shadow-[0_0_14px_#0511f2] flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-white" />
            </div>
            <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
          </div>
        </div>

        {/* LAYER 3: Center Kairos Emblem (Live 2.5D Hourglass) */}
        <div
          onClick={handleFlip}
          data-cursor-label="FLIP 180°"
          className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center cursor-pointer group select-none"
          style={{ transform: 'translateZ(45px)' }}
          title="KAIROS 48H Hourglass — click to flip"
        >
          {/* Logo Drop Shadow Projected Behind */}
          <div
            ref={shadowRef}
            className="absolute inset-0 rounded-full opacity-55 transition-transform duration-200 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(238, 5, 242, 0.36) 0%, rgba(118, 48, 217, 0.22) 48%, transparent 74%)',
              transform: 'translate3d(0px, 20px, 0) scale(0.92)',
            }}
          />

          {/* Interactive Specular Prism Glint tied to 2.5D Tilt */}
          <div
            ref={glintRef}
            className="absolute inset-4 rounded-full pointer-events-none opacity-0 transition-opacity duration-300 mix-blend-screen"
          />

          {/* Live Dynamic Sand Simulation */}
          <div className="absolute inset-0 w-full h-full pointer-events-none">
            <HourglassLiveSand isFlipped={isFlipped} onCycleComplete={handleFlip} />
          </div>

          {/* Rotating Official Kairos Glass Frame */}
          <div
            className="relative w-full h-full pointer-events-none"
            style={{
              transform: `rotateZ(${flipAngle}deg)`,
              transition: 'transform 1.1s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <Image
              src="/assets/kairos-hourglass-glass.png"
              alt="KAIROS 2027 Hourglass Official Emblem"
              fill
              priority
              sizes="(max-width: 768px) 256px, 320px"
              className="object-contain filter drop-shadow-[0_12px_30px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform"
            />
            <Image
              src="/assets/kairos-hourglass.png"
              alt="KAIROS Hourglass Static Reference"
              width={1}
              height={1}
              className="hidden opacity-0 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Central Quantum Constriction Ring */}
          <div
            className="absolute w-12 h-3 rounded-full border border-sky-400 bg-sky-400/20 shadow-[0_0_12px_#38bdf8] pointer-events-none animate-pulse"
            style={{ transform: 'translateZ(20px)' }}
          />
        </div>

        {/* LAYER 4: Foreground Holographic Telemetry HUD */}
        <div
          className="absolute top-2 right-4 sm:right-6 px-2.5 py-1 rounded-lg text-[10px] font-mono bg-slate-950/90 border border-purple-500/40 text-purple-200 shadow-lg shadow-black/60 backdrop-blur-md flex items-center gap-1.5 pointer-events-none"
          style={{ transform: 'translateZ(75px)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-aws-orange animate-ping" />
          <span className="font-bold tracking-wider text-white">48H CLOCK</span>
        </div>

        <div
          className="absolute pointer-events-none flex items-center justify-center"
          style={{ transform: 'translateZ(60px)' }}
        >
          <div className="w-2 h-2 rounded-full bg-purple-300 shadow-[0_0_10px_rgba(238,5,242,0.9)] animate-pulse" />
        </div>
      </div>
    </div>
  );
};
