'use client';

import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

/* =========================================================
   ANIMATION VARIANTS
========================================================= */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.08,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 90,
    scale: 0.985,
    filter: 'blur(8px)',
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.05,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const imageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 110,
    scale: 0.94,
    filter: 'blur(10px)',
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.3,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};
/* =========================================================
   GLASS TEXT
========================================================= */

function GlassText({
  children,
  className = '',
  duration = 5,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
}) {
  const clip = {
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent',
  } as const;

  return (
    <span className={`relative isolate inline-block ${className}`}>
      {/* =====================================================
          BASE TEXT
          Always visible in #171d4b
      ===================================================== */}
      <span
        className="relative inline-block"
        style={{
          ...clip,
          backgroundImage: 'linear-gradient(180deg, #171d4b 0%, #171d4b 100%)',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.35)) drop-shadow(0 5px 12px rgba(23,29,75,0.15))',
        }}
      >
        {children}
      </span>

      {/* =====================================================
          CONTINUOUS GOLD GLASS SHINE
      ===================================================== */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 inline-block"
        style={{
          ...clip,

          backgroundImage: `
            linear-gradient(
              105deg,

              transparent 0%,
              transparent 34%,

              rgba(212,175,55,0.02) 39%,
              rgba(212,175,55,0.12) 42%,
              rgba(212,175,55,0.38) 45%,

              rgba(212,175,55,0.82) 48%,
              rgba(255,239,170,1) 49.5%,
              rgba(255,255,255,0.98) 50%,
              rgba(255,226,130,0.95) 50.5%,

              rgba(212,175,55,0.72) 53%,
              rgba(212,175,55,0.25) 57%,
              rgba(212,175,55,0.05) 61%,

              transparent 66%,
              transparent 100%
            )
          `,

          backgroundSize: '280% 100%',
          backgroundRepeat: 'no-repeat',

          filter: 'drop-shadow(0 0 5px rgba(212,175,55,0.22))',
        }}
        initial={{
          backgroundPosition: '120% 50%',
        }}
        animate={{
          backgroundPosition: ['120% 50%', '-120% 50%'],
        }}
        transition={{
          duration,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'linear',
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* =========================================================
   COMPONENT
========================================================= */

export default function AboutInfinium() {
  return (
    <section className="bg-background relative w-full overflow-hidden px-5 py-14 sm:px-8 sm:py-20 md:px-10 md:py-24 lg:px-12 lg:py-25">
      {/* =====================================================
          AMBIENT LIGHT — LEFT
      ===================================================== */}

      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-1/4 -left-40 h-87.5 w-87.5 rounded-full bg-white/[0.035] blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.08, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* =====================================================
          AMBIENT LIGHT — RIGHT
      ===================================================== */}

      <motion.div
        aria-hidden
        className="bg-brand-gold/2.5 pointer-events-none absolute -right-40 bottom-0 h-87.5 w-87.5 rounded-full blur-[110px]"
        animate={{
          x: [0, -50, 0],
          y: [0, 30, 0],
          scale: [1, 1.06, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* =====================================================
          MAIN GRID
      ===================================================== */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15,
        }}
        className="relative mx-auto grid w-full max-w-360 grid-cols-1 items-center gap-12 sm:gap-14 md:gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20 xl:gap-25"
      >
        {/* =====================================================
            IMAGE
        ===================================================== */}

        <motion.div
          variants={imageVariants}
          className="relative mx-auto w-full max-w-190 lg:max-w-none"
        >
          <motion.div
            whileHover={{
              scale: 1.012,
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative overflow-hidden rounded-[18px] will-change-transform"
          >
            <Image
              src="/images/home/about/core.gif"
              alt="INFINIUM architectural vision"
              width={760}
              height={467}
              priority
              unoptimized
              sizes="
                (max-width: 639px) 100vw,
                (max-width: 1023px) 92vw,
                55vw
              "
              className="h-auto w-full object-cover"
            />

            {/* =================================================
                CONTINUOUS IMAGE GLASS SWEEP
            ================================================= */}

            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-[-35%] w-[20%] skew-x-[-18deg] bg-linear-to-r from-transparent via-white/20 to-transparent blur-lg"
              animate={{
                x: ['0%', '720%'],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: 'easeInOut',
              }}
            />

            {/* Subtle permanent glass overlay */}
            <div
              aria-hidden
              className="to-brand-gold/1.5 pointer-events-none absolute inset-0 bg-linear-to-br from-white/2.5 via-transparent"
            />
          </motion.div>

          {/* =================================================
              GOLD ACCENT LINE
          ================================================= */}

          <motion.div
            initial={{
              width: 0,
              opacity: 0,
            }}
            whileInView={{
              width: 60,
              opacity: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: 0.55,
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-brand-gold absolute -bottom-3 left-0 h-px shadow-[0_0_12px_rgba(212,175,55,0.45)] sm:-bottom-4"
          />
        </motion.div>

        {/* =====================================================
            CONTENT
        ===================================================== */}

        <motion.div
          variants={containerVariants}
          className="relative mx-auto w-full max-w-150 lg:mx-0 lg:max-w-142.5"
        >
          {/* ===================================================
              EYEBROW
          =================================================== */}

          <motion.div variants={fadeUpVariants} className="flex items-center gap-3 sm:gap-4">
            <motion.span
              initial={{
                width: 0,
                opacity: 0,
              }}
              whileInView={{
                width: 40,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-brand-gold h-px shrink-0 shadow-[0_0_10px_rgba(212,175,55,0.45)]"
            />

            <GlassText
              duration={3.8}
              className="font-secondary text-[11px] font-medium tracking-[0.24em] uppercase sm:text-[12px]"
            >
              About Us
            </GlassText>
          </motion.div>

          {/* ===================================================
              HEADING
          =================================================== */}

          <motion.h2
            variants={fadeUpVariants}
            className="mt-5 max-w-190 overflow-visible text-[clamp(1rem,4vw,5rem)] font-normal"
          >
            <GlassText duration={5.5}>
              The <span className="italic">INFINIUM</span> Story
            </GlassText>
          </motion.h2>
          {/* ===================================================
              DIVIDER
          =================================================== */}

          <motion.div variants={fadeUpVariants} className="mt-7 flex items-center gap-3 sm:mt-8">
            <motion.span
              initial={{
                width: 0,
                opacity: 0,
              }}
              whileInView={{
                width: 56,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.3,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-brand-gold h-px shadow-[0_0_10px_rgba(212,175,55,0.45)]"
            />

            <motion.span
              initial={{
                scale: 0,
                opacity: 0,
              }}
              whileInView={{
                scale: 1,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.65,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-brand-gold h-1.5 w-1.5 rounded-full shadow-[0_0_9px_rgba(212,175,55,0.65)]"
            />
          </motion.div>

          {/* ===================================================
              DESCRIPTION
          =================================================== */}

          <motion.p
            variants={fadeUpVariants}
            className="font-secondary text-brand-navy/70 mt-7 max-w-140 text-[15px] leading-[1.85] font-normal tracking-[0.005em] sm:mt-8 sm:text-[16px] sm:leading-[1.9] md:text-[17px] lg:text-[16px]"
          >
            At INFINIUM, we believe a space should do more than meet expectations. It should inspire
            possibilities, enrich everyday experiences and create a lasting sense of belonging.
            Guided by thoughtful design, purposeful innovation and an unwavering commitment to
            quality, we create spaces that bring greater meaning to the way people live.
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}
