'use client';

import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const clip: CSSProperties = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

function GlassText({
  children,
  duration = 6,
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
  animateShine?: boolean;
}) {
  return (
    <span className="relative isolate inline-block">
      {/* brand navy body */}
      <span
        className="relative inline-block pb-[0.1em]"
        style={{
          ...clip,
          color: '#0B1F3A',
          backgroundColor: '#0B1F3A',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.15)) drop-shadow(0 10px 20px rgba(11,31,58,0.22))',
        }}
      >
        {children}
      </span>

      {/* moving gold shine */}
      {animateShine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block pb-[0.1em]"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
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

export default function OurStory() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-[4.2vw] lg:py-20">
      <div className="mx-auto grid max-w-375 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <motion.div {...reveal()}>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#bb8753]" />
            <p className="font-secondary text-[11px] font-medium tracking-[0.2em] text-[#35384a] uppercase">
              Our Story
            </p>
          </div>

          <h1 className="mt-3 text-[clamp(32px,9vw,46px)] leading-[1.1] font-normal tracking-[-1px] md:text-[56px] lg:text-[clamp(40px,3.8vw,64px)]">
            <span className="block">
              <GlassText animateShine={!shouldReduceMotion}>Enriching lifestyles.</GlassText>
            </span>
            <span className="block">
              <GlassText animateShine={!shouldReduceMotion}>Creating vibrant spaces.</GlassText>
            </span>
          </h1>

          <h2 className="mt-5 text-[19px] leading-[1.35] font-normal text-[#bb8753] sm:text-[24px]">
            Aspirational living. Sustainable thinking. Vibrant spaces.
          </h2>

          <div className="font-secondary mt-5 max-w-147.5 space-y-4 border-l border-[#bb8753]/40 pl-4 text-[14px] leading-[1.75] text-[#29344b] sm:pl-6 sm:text-[15px]">
            <p>
              At Infinium, we are more than a real estate company. We are passionate advocates of
              aspirational and sustainable living, creating vibrant and positive communities that
              reflect the dreams and aspirations of our customers.
            </p>
            <p>
              Through thoughtful design, innovation, and personalized service, we create homes and
              neighbourhoods that combine comfort, sustainability, and a strong sense of belonging.
            </p>
          </div>
        </motion.div>

        {/* Image with offset gold frame */}
        <motion.div {...reveal(0.15)} className="relative pr-3 pb-3 sm:pr-5 sm:pb-5">
          <div className="absolute top-6 right-0 bottom-0 left-6 rounded-2xl border border-[#bb8753]/60 sm:top-10 sm:left-10" />

          <div className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(11,31,58,0.5)]">
            <Image
              src="/images/about/about.webp"
              alt="Infinium aspirational and sustainable living space"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.04]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
