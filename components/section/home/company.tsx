'use client';

import Image from 'next/image';
import { type ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;

const companies = [
  {
    src: '/logo/onelife.png',
    alt: 'OneLife by Infinium',
    index: '01',
  },
  {
    src: '/logo/commercial.png',
    alt: 'Infinium Commercial',
    index: '02',
  },
];

/* -------------------------------------------
   Glass text
-------------------------------------------- */

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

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
        className="relative inline-block"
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
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/* -------------------------------------------
   Variants
-------------------------------------------- */

const headingVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.05,
    },
  },
};

const lineVariants: Variants = {
  hidden: {
    y: '110%',
    opacity: 0,
    filter: 'blur(12px)',
  },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.2,
      ease: expoOut,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease,
    },
  },
};

/* -------------------------------------------
   Logo
-------------------------------------------- */

function LogoCard({ company }: { company: (typeof companies)[number] }) {
  return (
    <motion.div variants={fadeUp} className="flex min-w-0 flex-1 items-center justify-center">
      <Image
        src={company.src}
        alt={company.alt}
        width={260}
        height={140}
        sizes="(max-width: 640px) 50vw, 260px"
        className="h-auto max-h-[68px] w-auto max-w-[145px] object-contain sm:max-h-[100px] sm:max-w-[230px]"
      />
    </motion.div>
  );
}

/* -------------------------------------------
   Connector
-------------------------------------------- */
function Connector({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.div
      variants={fadeUp}
      aria-hidden
      className="relative flex shrink-0 items-center justify-center"
    >
      {/* left line */}
      <span className="h-px w-1 bg-gradient-to-r from-transparent to-[#bd8b55]/60 sm:w-2" />

      {/* infinity */}
      <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#bd8b55]/30 bg-white sm:h-10 sm:w-10">
        {!reduceMotion && (
          <motion.span
            className="absolute inset-0 rounded-full border border-[#bd8b55]/30"
            initial={{
              scale: 1,
              opacity: 0.6,
            }}
            animate={{
              scale: 1.5,
              opacity: 0,
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        )}

        <svg viewBox="0 0 32 16" className="h-3 w-5 sm:h-4 sm:w-7" fill="none">
          <path
            d="M16 8c-2.6-3.4-5-5-7.6-5C5.4 3 3 5.2 3 8s2.4 5 5.4 5c2.6 0 5-1.6 7.6-5Zm0 0c2.6 3.4 5 5 7.6 5 3 0 5.4-2.2 5.4-5s-2.4-5-5.4-5C21 3 18.6 4.6 16 8Z"
            stroke="#bd8b55"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {/* right line */}
      <span className="h-px w-1 bg-gradient-to-l from-transparent to-[#bd8b55]/60 sm:w-2" />
    </motion.div>
  );
}

/* -------------------------------------------
   Section
-------------------------------------------- */

export default function GroupOfCompanies() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-6 lg:px-12 lg:py-10">
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center">
        {/* ===================== HEADING ===================== */}

        <motion.div
          variants={headingVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.4,
          }}
          className="flex flex-col items-center text-center"
        >
          {/* eyebrow */}
          <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3 sm:mb-6 sm:gap-4">
            <span className="h-px w-7 bg-[#bd8b55] shadow-[0_0_10px_rgba(189,139,85,0.5)] sm:w-12" />

            <span className="text-[10px] font-semibold tracking-[0.25em] text-[#bd8b55] uppercase sm:text-[12px] sm:tracking-[0.28em]">
              Our Brands
            </span>

            <span className="h-px w-7 bg-[#bd8b55] shadow-[0_0_10px_rgba(189,139,85,0.5)] sm:w-12" />
          </motion.div>

          {/* heading */}
          <h2 className="font-primary text-[22px] leading-none font-normal tracking-[-0.03em] whitespace-nowrap sm:text-[28px] md:text-[36px] lg:text-[46px] xl:text-[56px]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span variants={lineVariants} className="block">
                <GlassText duration={6.5}>Group of Companies</GlassText>
              </motion.span>
            </span>
          </h2>

          {/* accent */}
          <motion.span
            variants={{
              hidden: {
                scaleX: 0,
                opacity: 0,
              },
              visible: {
                scaleX: 1,
                opacity: 1,
                transition: {
                  duration: 1,
                  ease,
                },
              },
            }}
            className="mt-4 h-px w-12 origin-center bg-gradient-to-r from-transparent via-[#bd8b55] to-transparent sm:mt-6 sm:w-24"
          />
        </motion.div>

        {/* ===================== LOGOS ===================== */}
        <motion.div
          variants={headingVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          className="mt-10 flex w-fit items-center justify-center gap-2 sm:mt-14 sm:gap-4 lg:mt-16"
        >
          <LogoCard company={companies[0]} />

          <Connector reduceMotion={reduceMotion} />

          <LogoCard company={companies[1]} />
        </motion.div>
      </div>
    </section>
  );
}
