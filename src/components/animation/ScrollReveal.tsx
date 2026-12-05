'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  scale?: number;
  threshold?: number;
  once?: boolean;
  immediate?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.56,
  direction = 'up',
  distance = 22,
  scale = 0.985,
  threshold = 0.06,
  once = true,
  immediate = false,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const getInitialOffset = () => {
    switch (direction) {
      case 'up':
        return { x: 0, y: distance };
      case 'down':
        return { x: 0, y: -distance };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'none':
      default:
        return { x: 0, y: 0 };
    }
  };

  const offset = getInitialOffset();
  const initialState = {
    opacity: 0,
    x: offset.x,
    y: offset.y,
    scale,
  };

  const visibleState = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  const transition = {
    duration,
    delay,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initialState}
        animate={visibleState}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={visibleState}
      viewport={{
        once,
        amount: threshold,
        margin: '0px 0px -24px 0px',
      }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
};
