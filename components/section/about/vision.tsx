'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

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

const visionItems = [
  {
    id: '01',
    title: 'Transparency',
    description: 'Open communication, built on trust.',
    icon: '/images/about/vission/1.png',
  },
  {
    id: '02',
    title: 'Customer Centricity',
    description: 'People at the centre of our decisions.',
    icon: '/images/about/vission/2.png',
  },
  {
    id: '03',
    title: 'Excellence',
    description: 'Quality in every considered detail.',
    icon: '/images/about/vission/3.png',
  },
  {
    id: '04',
    title: 'Team Work',
    description: 'A shared commitment to better living.',
    icon: '/images/about/vission/4.png',
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function OurVision() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-[5.5%] lg:py-24">
      <div className="mx-auto w-full max-w-360">
        {/* Label + vision statement */}
        <motion.div {...reveal()} className="mx-auto max-w-275 text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#bb8753]" />
            <p className="font-secondary text-[12px] font-medium tracking-[0.25em] text-[#bb8753] uppercase sm:text-[14px]">
              Our Vision
            </p>
            <span className="h-px w-10 bg-[#bb8753]" />
          </div>

          <h2 className="text-[22px] leading-none font-normal tracking-[-0.03em] sm:text-[28px] md:text-[36px] lg:text-[46px] xl:text-[56px]">
            <GlassText animateShine={!shouldReduceMotion} duration={8}>
              Vibrant spaces. Richer lives. Lasting value.{' '}
            </GlassText>
          </h2>
        </motion.div>

        {/* Values */}
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {visionItems.map((item, index) => (
            <motion.li key={item.id} {...reveal(index * 0.1)} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-tl-[48px] rounded-tr-xl rounded-br-[48px] rounded-bl-xl border border-[#27344b]/10 bg-[#faf7f2] p-6 transition-all duration-500 hover:-translate-y-2 hover:bg-[#172344] hover:shadow-[0_30px_50px_-25px_rgba(11,31,58,0.6)] lg:p-8">
                {/* Large number */}
                <span className="pointer-events-none absolute top-3 right-5 text-[64px] leading-none font-light text-[#bb8753]/25 transition-colors duration-500 group-hover:text-[#e2c98e]/40">
                  {item.id}
                </span>

                <div className="flex h-18 w-18 items-center justify-center rounded-full bg-white shadow-[0_10px_25px_-12px_rgba(11,31,58,0.35)]">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-11 w-11 object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <h3 className="mt-8 text-[21px] leading-tight font-normal text-[#18213f] transition-colors duration-500 group-hover:text-white">
                  {item.title}
                </h3>
                <span className="mt-4 block h-0.5 w-10 bg-[#bb8753] transition-all duration-500 group-hover:w-20" />
                <p className="font-secondary mt-4 text-[14px] leading-[1.6] text-[#5f6472] transition-colors duration-500 group-hover:text-white/80">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
