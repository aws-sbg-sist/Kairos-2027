'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface StarMote {
  x: number;
  y: number;
  z: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface ShootingComet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

const COLORS = ['#ee05f2', '#a855f7', '#38bdf8', '#c084fc', '#ffffff'];
const MAX_LINK_DIST_SQ = 110 * 110;
const POINTER_DIST_SQ = 170 * 170;

export const GlobalAmbientBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const starCount = width < 768 ? 36 : 56;
    const stars: StarMote[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.35 + Math.random() * 0.85,
      size: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16 - 0.04,
      alpha: 0.28 + Math.random() * 0.58,
      twinkleSpeed: 0.8 + Math.random() * 2.0,
      phase: Math.random() * Math.PI * 2,
      color: COLORS[i % COLORS.length],
    }));

    const comets: ShootingComet[] = [];
    let nextCometAt = performance.now() + 2600;

    let mouseX = -9999;
    let mouseY = -9999;
    let scrollFactor = window.scrollY * 0.04;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onPointerLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    const onScroll = () => {
      scrollFactor = window.scrollY * 0.04;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let lastRender = lastTime;
    const FRAME_INTERVAL_MS = 32; // Smooth ~30fps starfield preserves GPU headroom for 60-120fps scrolling & hover

    const spawnComet = () => {
      const fromTop = Math.random() > 0.35;
      const startX = fromTop ? Math.random() * width * 0.85 : -40;
      const startY = fromTop ? -20 : Math.random() * height * 0.45;
      const speed = 7 + Math.random() * 4;
      const angle = (22 + Math.random() * 18) * (Math.PI / 180);
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      const norm = Math.hypot(vx, vy) || 1;
      comets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        ux: vx / norm,
        uy: vy / norm,
        length: 75 + Math.random() * 70,
        life: 0,
        maxLife: 1.15 + Math.random() * 0.5,
        color: Math.random() > 0.45 ? '#ee05f2' : '#38bdf8',
      });
    };

    const render = (now: number) => {
      rafId = 0;
      if (document.hidden) return;

      if (now - lastRender < FRAME_INTERVAL_MS) {
        rafId = requestAnimationFrame(render);
        return;
      }
      lastRender = now;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now * 0.001;
      const frameStep = dt * 60;

      ctx.clearRect(0, 0, width, height);

      // Update positions & precompute wrapped Y once per frame
      const drawYArr = new Float32Array(stars.length);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx * s.z * frameStep;
        s.y += s.vy * s.z * frameStep;

        if (s.x < -10) s.x = width + 10;
        else if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        else if (s.y > height + 10) s.y = -10;

        drawYArr[i] = ((s.y - scrollFactor * s.z) % height + height) % height;
      }

      // Single batched path for constellation filaments
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(118, 48, 217, 0.11)';
      ctx.lineWidth = 0.6;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const dy1 = drawYArr[i];
        let links = 0;
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[j].x - s.x;
          if (dx > 110 || dx < -110) continue;
          const dy = drawYArr[j] - dy1;
          if (dy > 110 || dy < -110) continue;
          if (dx * dx + dy * dy < MAX_LINK_DIST_SQ) {
            ctx.moveTo(s.x, dy1);
            ctx.lineTo(stars[j].x, drawYArr[j]);
            links++;
            if (links >= 2) break;
          }
        }
      }
      ctx.stroke();

      // Pointer tethers (only when cursor is inside viewport)
      if (mouseX > -999) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(238, 5, 242, 0.16)';
        ctx.lineWidth = 0.75;
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const dx = mouseX - s.x;
          if (dx > 170 || dx < -170) continue;
          const dy = mouseY - drawYArr[i];
          if (dy > 170 || dy < -170) continue;
          if (dx * dx + dy * dy < POINTER_DIST_SQ) {
            ctx.moveTo(s.x, drawYArr[i]);
            ctx.lineTo(mouseX, mouseY);
          }
        }
        ctx.stroke();
      }

      // Render star dots
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = s.alpha * (0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, drawYArr[i], s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Periodic cyber shooting comets
      if (now >= nextCometAt) {
        spawnComet();
        nextCometAt = now + 4500 + Math.random() * 5500;
      }

      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.life += dt;
        if (c.life >= c.maxLife) {
          comets.splice(i, 1);
          continue;
        }
        c.x += c.vx * frameStep;
        c.y += c.vy * frameStep;
        const fade = Math.sin((c.life / c.maxLife) * Math.PI);
        const tailX = c.x - c.ux * c.length;
        const tailY = c.y - c.uy * c.length;

        const grad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.85 * fade})`);
        grad.addColorStop(
          0.25,
          c.color === '#ee05f2' ? `rgba(238, 5, 242, ${0.55 * fade})` : `rgba(56, 189, 248, ${0.55 * fade})`
        );
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      } else if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Volumetric Cyber Nebula Glows + Engineering Grid (Single static composited layer) */}
      <div
        className="absolute inset-0 tech-grid-pattern opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 10%, rgba(238, 5, 242, 0.14) 0%, transparent 45%), radial-gradient(circle at 88% 48%, rgba(5, 17, 242, 0.14) 0%, transparent 48%), radial-gradient(circle at 46% 92%, rgba(118, 48, 217, 0.14) 0%, transparent 46%), linear-gradient(to right, rgba(168, 85, 247, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.035) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 44px 44px, 44px 44px',
        }}
      />

      {/* Live Interactive Starfield + Comets + Constellation Canvas */}
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      )}
    </div>
  );
};
