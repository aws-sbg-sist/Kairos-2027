'use client';

import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export interface KineticTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  highlightWords?: string[];
  highlightClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  immediate?: boolean;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.045,
  highlightWords = [],
  highlightClassName = 'gradient-text-kairos text-glow-kairos',
  as = 'h2',
  immediate = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  const words = text.split(' ');
  const Tag = as as React.ElementType;

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '');
          const isHighlight = highlightWords.some(
            (hw) => hw.toLowerCase() === cleanWord.toLowerCase()
          );
          return (
            <span key={idx} className={`${isHighlight ? highlightClassName : ''} ${wordClassName}`}>
              {word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    );
  }

  const visible = immediate || isInView;

  return (
    <Tag
      ref={ref}
      className={`inline-flex flex-wrap gap-x-[0.26em] gap-y-0.5 ${className}`}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '');
        const isHighlight = highlightWords.some(
          (hw) => hw.toLowerCase() === cleanWord.toLowerCase()
        );

        return (
          <span key={idx} aria-hidden="true" className="inline-block overflow-hidden py-0.5">
            <motion.span
              initial={{ opacity: 0, y: '92%', filter: 'blur(4px)' }}
              animate={
                visible
                  ? { opacity: 1, y: '0%', filter: 'blur(0px)' }
                  : { opacity: 0, y: '92%', filter: 'blur(4px)' }
              }
              transition={{
                duration: 0.56,
                delay: delay + idx * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block transition-transform duration-200 hover:-translate-y-0.5 ${
                isHighlight ? highlightClassName : ''
              } ${wordClassName}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
};
