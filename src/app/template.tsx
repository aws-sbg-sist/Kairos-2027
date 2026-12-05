'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

let hasRenderedInitialShell = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [shouldAnimate] = useState(() => {
    if (!hasRenderedInitialShell) {
      return false;
    }
    return true;
  });

  useEffect(() => {
    hasRenderedInitialShell = true;
  }, []);

  if (prefersReducedMotion || !shouldAnimate) {
    return <div className="relative z-10">{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10"
    >
      {children}
    </motion.div>
  );
}
