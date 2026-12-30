'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

const GOLD_GRADIENT =
  'linear-gradient(105deg, transparent 0%, transparent 34%, rgba(212,175,55,0.02) 39%, rgba(212,175,55,0.12) 42%, rgba(212,175,55,0.38) 45%, rgba(212,175,55,0.82) 48%, rgba(255,239,170,1) 49.5%, rgba(255,255,255,0.98) 50%, rgba(255,226,130,0.95) 50.5%, rgba(212,175,55,0.72) 53%, rgba(212,175,55,0.25) 57%, rgba(212,175,55,0.05) 61%, transparent 66%, transparent 100%)';

type GlassTextProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  color?: string;
  gradient?: string;
  animateShine?: boolean;
};

const clip: CSSProperties = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
};

export default function GlassText({
  children,
  className = '',
  duration = 5,
  color = '#171d4b',
  gradient = GOLD_GRADIENT,
  animateShine = true,
}: GlassTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const shine = shineRef.current;
    if (!animateShine || !root || !shine || typeof shine.animate !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const anim = shine.animate(
      [{ backgroundPosition: '120% 50%' }, { backgroundPosition: '-120% 50%' }],
      { duration: duration * 1000, iterations: Infinity, easing: 'linear' },
    );

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? anim.play() : anim.pause()));
    io.observe(root);

    return () => {
      io.disconnect();
      anim.cancel();
    };
  }, [duration, animateShine]);

  return (
    <span ref={rootRef} className={`relative isolate inline-block ${className}`}>
      <span
        className="relative inline-block"
        style={{
          color,
          textShadow: '0 1px 0 rgba(255,255,255,0.35), 0 5px 12px rgba(23,29,75,0.15)',
        }}
      >
        {children}
      </span>

      {animateShine && (
        <span
          ref={shineRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...clip,
            backgroundImage: gradient,
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '120% 50%',
          }}
        >
          {children}
        </span>
      )}
    </span>
  );
}
