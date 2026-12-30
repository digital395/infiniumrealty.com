'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function GlassText({
  children,
  duration = 6,
  shine = true,
  className = '',
}: {
  children: ReactNode;
  duration?: number;
  shine?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const showShine = shine && !reduceMotion;

  return (
    <span className={`relative isolate block w-fit max-w-full ${className}`}>
      {/* Base: solid colour, always visible */}
      <span className="relative block text-[#292566] [text-shadow:0_1px_0_rgba(255,255,255,0.35),0_8px_18px_rgba(41,37,102,0.2)]">
        {children}
      </span>

      {/* Shine overlay (decorative) */}
      {showShine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[-0.1em] bottom-[-0.25em] block bg-[linear-gradient(105deg,transparent_0%,transparent_38%,rgba(187,135,83,0.15)_43%,rgba(187,135,83,0.9)_48%,rgba(255,226,170,1)_50%,rgba(187,135,83,0.8)_52%,rgba(187,135,83,0.15)_57%,transparent_62%,transparent_100%)] bg-size-[280%_100%] bg-clip-text bg-no-repeat pt-[0.1em] pb-[0.25em] text-transparent select-none"
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}
