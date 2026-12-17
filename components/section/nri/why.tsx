'use client';

import { useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Eye, Gem, Heart, ShieldCheck, Sparkles } from 'lucide-react';

const reasons = [
  {
    icon: Eye,
    title: 'Transparent Engagement',
    text: 'Open communication with every customer, partner and investor, so you always know where your investment stands, even from another time zone.',
  },
  {
    icon: ShieldCheck,
    title: 'Uncompromised Quality',
    text: 'From the foundation to the finishing touches, we hold the highest standards of craftsmanship, so you can trust what you cannot inspect every week.',
  },
  {
    icon: Clock,
    title: 'Timely Project Delivery',
    text: 'We are committed to delivering on time, surpassing industry standards, for a hassle-free experience whether you live here or abroad.',
  },
  {
    icon: Heart,
    title: 'Customer-Centric Approach',
    text: 'Your needs sit at the heart of everything we do. Our team is here to guide you at every step of the journey.',
  },
  {
    icon: Gem,
    title: 'Exquisite Design Excellence',
    text: 'Best-in-class space planning with natural light, ventilation, lush greenery and open spaces.',
  },
  {
    icon: Sparkles,
    title: 'Enriched Lifestyles',
    text: 'Lifestyle amenities and features that make your home an extension of the way you live, and great value for money.',
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Glass text                                                          */
/* ------------------------------------------------------------------ */

const clip: CSSProperties = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

function GlassText({
  children,
  duration = 6,
  delay = 0,
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
  delay?: number;
  animateShine?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const shine = animateShine && !reduceMotion;

  return (
    <span className="relative isolate inline-block">
      <span
        className="relative inline-block pb-[0.1em]"
        style={{
          ...clip,
          backgroundColor: '#0B1F3A',
          backgroundImage:
            'linear-gradient(180deg, #16325a 0%, #0B1F3A 45%, #07152a 100%)',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.35)) drop-shadow(0 10px 20px rgba(11,31,58,0.22))',
        }}
      >
        {children}
      </span>

      {shine && (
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
          transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="h-px w-10 bg-brand-gold" />
      <span className="text-[10px] font-medium tracking-[0.28em] text-brand-navy/55 uppercase sm:text-[11px]">
        {children}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section — editorial index                                           */
/* ------------------------------------------------------------------ */

function WhyInfinium() {
  const listRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  // Soft gold light that follows the cursor across the list
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = listRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="relative bg-[#FBFAF7] text-brand-navy">
      <div className="mx-auto max-w-360 px-6 py-20 sm:px-10 sm:py-24 lg:px-14.5 lg:py-32">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <Eyebrow>The Infinium Promise</Eyebrow>

            <h2 className="font-primary text-[40px] leading-[1.05] font-normal tracking-[-0.03em] sm:text-[54px] lg:text-[72px]">
              <span className="block">
                <GlassText duration={7}>Why NRIs Trust the</GlassText>
              </span>
              <span className="block">
                <GlassText duration={7} delay={0.6}>
                  House of Infinium
                </GlassText>
              </span>
            </h2>
          </div>

          <p className="max-w-95 text-[13px] leading-[1.9] text-brand-navy/60 sm:text-[14px] lg:mb-3">
            A promise built on transparency, quality and thoughtful experiences
            — from the first conversation to life beyond possession.
          </p>
        </motion.div>

        {/* List */}
        <div
          ref={listRef}
          onMouseMove={handleMove}
          onMouseLeave={() => setHovered(null)}
          className="relative mt-16 sm:mt-20 lg:mt-24"
        >
          {/* Cursor-following light */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden transition-opacity duration-500 lg:block"
            style={{
              opacity: hovered === null ? 0 : 1,
              background:
                'radial-gradient(520px circle at var(--x, 50%) var(--y, 50%), rgba(187,135,83,0.12), transparent 65%)',
            }}
          />

          {reasons.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
              onMouseEnter={() => setHovered(i)}
              className="relative"
            >
              {/* Top hairline — draws in on entrance */}
              <motion.span
                aria-hidden
                className="absolute top-0 left-0 h-px w-full origin-left bg-brand-navy/15"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE }}
              />

              {/* Gold hairline — sweeps across on hover */}
              <span
                aria-hidden
                className={`absolute top-0 left-0 h-px w-full origin-left bg-brand-gold transition-transform duration-700 ease-out ${
                  hovered === i ? 'scale-x-100' : 'scale-x-0'
                }`}
              />

              <div
                className="grid grid-cols-1 gap-x-8 gap-y-5 py-9 transition-opacity duration-500 sm:py-11 lg:grid-cols-12 lg:items-center lg:py-12"
                style={{
                  opacity: hovered === null || hovered === i ? 1 : 0.38,
                }}
              >
                <Icon
                  size={30}
                  strokeWidth={1}
                  className={`transition-all duration-500 lg:col-span-1 ${
                    hovered === i
                      ? 'translate-x-1 text-brand-gold'
                      : 'text-brand-gold/80'
                  }`}
                />

                <h3
                  className={`font-primary text-[26px] leading-[1.15] font-normal tracking-[-0.02em] transition-transform duration-700 ease-out sm:text-[32px] lg:col-span-6 lg:text-[40px] ${
                    hovered === i ? 'lg:translate-x-3' : ''
                  }`}
                >
                  {title}
                </h3>

                <p className="max-w-md text-[13px] leading-[1.9] text-brand-navy/60 sm:text-[14px] lg:col-span-4 lg:col-start-9">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Closing hairline */}
          <span aria-hidden className="block h-px w-full bg-brand-navy/15" />
        </div>
      </div>
    </section>
  );
}

export default WhyInfinium;
