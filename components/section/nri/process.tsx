'use client';

import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const steps = [
  {
    title: 'Share Your Requirements',
    text: 'Tell us your preferred configuration, location and budget through the form, a call or WhatsApp.',
  },
  {
    title: 'Shortlist a Project',
    text: 'Our team walks you through project details, floor plans, availability and pricing.',
  },
  {
    title: 'Visit or Connect Remotely',
    text: 'Visit the site on your next trip home, or have a family member visit on your behalf while we keep you updated.',
  },
  {
    title: 'Documentation & Booking',
    text: 'We guide you through paperwork and the booking process with complete transparency.',
  },
  {
    title: 'Stay Updated Until Handover',
    text: 'Receive regular progress updates until your home is delivered on time.',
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
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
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
          backgroundColor: '#292566',
          backgroundImage:
            'linear-gradient(180deg, #3b3585 0%, #292566 45%, #1a1744 100%)',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.35)) drop-shadow(0 10px 20px rgba(41,37,102,0.22))',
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
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

function Eyebrow({ children, light = true }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className={`h-px w-4 ${light ? 'bg-white/40' : 'bg-[#292566]/40'}`} />
      <span
        className={`text-[11px] font-medium tracking-[0.16em] uppercase sm:text-[12px] ${
          light ? 'text-white/60' : 'text-[#292566]/60'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

function Process() {
  return (
    <section className="bg-white text-[#292566]">
      <div className="mx-auto max-w-360 px-6 py-16 sm:px-10 lg:px-14.5 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Eyebrow light={false}>How It Works</Eyebrow>
          <h2 className="font-primary max-w-190 text-[34px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[42px] lg:text-[48px]">
            <GlassText duration={7}>A Simple Path to Your New Home</GlassText>
          </h2>
        </motion.div>

        <ol className="mt-12 grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              className="group relative border-t border-[#292566]/25 py-7 lg:pr-2"
            >
              {/* Gold line that draws across the top on hover */}
              <span
                aria-hidden
                className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-brand-gold transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              <span className="font-primary text-[40px] leading-none font-normal text-[#292566]/25 transition-colors duration-500 group-hover:text-brand-gold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-primary mt-4 text-[19px] leading-[1.35] font-normal">
                {s.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.8] text-[#292566]/70">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Process;
