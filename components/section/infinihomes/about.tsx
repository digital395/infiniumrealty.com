'use client';

import Image from 'next/image';
import { LazyMotion, domAnimation, m, useReducedMotion, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

type AboutProps = {
  data: {
    eyebrow: string;
    heading: {
      lineOne: string;
      lineTwo: string;
      lineThree: string;
    };
    // intro: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    content: {
      eyebrow: string;
      heading: {
        lineOne: string;
        lineTwo: string;
        lineThree: string;
      };
      paragraphs: readonly string[];
      closingStatement: {
        lineOne: string;
        lineTwo: string;
      };
    };
    philosophy: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
};

/* -----------------------------------------
   ANIMATION SYSTEM
------------------------------------------ */

// Parent stagger animation
const sectionReveal: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

// Heading stagger animation
const contentReveal: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Fade and move upward
const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease,
    },
  },
};

// Text mask reveal
const headingLine: Variants = {
  hidden: {
    y: '110%',
  },
  show: {
    y: '0%',
    transition: {
      duration: 0.85,
      ease,
    },
  },
};

// Horizontal line reveal
const lineReveal: Variants = {
  hidden: {
    scaleX: 0,
  },
  show: {
    scaleX: 1,
    transition: {
      duration: 0.8,
      ease,
    },
  },
};

// Image cover reveal
const imageReveal: Variants = {
  hidden: {
    scaleX: 1,
  },
  show: {
    scaleX: 0,
    transition: {
      duration: 1,
      ease,
      delay: 0.15,
    },
  },
};

// Image subtle zoom
const imageScale: Variants = {
  hidden: {
    scale: 1.08,
  },
  show: {
    scale: 1,
    transition: {
      duration: 1.4,
      ease,
    },
  },
};

// Trigger only when element enters viewport
const viewport = {
  once: true,
  amount: 0.15,
  margin: '0px 0px -40px 0px',
} as const;

/* -----------------------------------------
   REUSABLE HEADING LINE
------------------------------------------ */

function MaskLine({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className="mb-[-0.06em] block overflow-hidden pb-[0.06em]">
      <m.span variants={headingLine} className={`block ${className}`}>
        {children}
      </m.span>
    </span>
  );
}

/* -----------------------------------------
   MAIN COMPONENT
------------------------------------------ */

export default function About({ data }: AboutProps) {
  const reducedMotion = useReducedMotion();

  // Disable initial hidden states for reduced-motion users
  const initial = reducedMotion ? false : 'hidden';

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="relative w-full overflow-hidden bg-white px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-16 lg:px-[2.5vw] lg:pt-[5vw] lg:pb-[3vw]">
        <div className="mx-auto w-full max-w-[1600px]">
          {/* =====================================
              INTRODUCTION
          ====================================== */}

          <m.div variants={sectionReveal} initial={initial} whileInView="show" viewport={viewport}>
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <m.span variants={lineReveal} className="h-px w-8 origin-left bg-[#bb8753] sm:w-10" />

              <m.p
                variants={fadeUp}
                className="font-secondary text-[10px] font-medium tracking-[0.19em] text-[#4f5360] uppercase sm:text-[12px] lg:text-[13px]"
              >
                {data.eyebrow}
              </m.p>
            </div>

            {/* Main heading */}
            <m.h1
              variants={contentReveal}
              className="font-primary mt-6 max-w-275 text-[clamp(43px,7vw,78px)] leading-[1.04] font-normal tracking-[-0.045em] text-[#172441] sm:mt-7 lg:mt-[2vw]"
            >
              <MaskLine>{data.heading.lineOne}</MaskLine>

              <MaskLine>{data.heading.lineTwo}</MaskLine>

              <MaskLine className="text-[#bb8753]">{data.heading.lineThree}</MaskLine>
            </m.h1>

            {/* Intro description */}
            {/* <m.p
              variants={fadeUp}
              className="font-secondary mt-6 max-w-180 text-[13px] leading-[1.85] font-medium text-[#3f4859] sm:mt-7 sm:text-[15px] lg:mt-[2vw] lg:text-[16px]"
            >
              {data.intro}
            </m.p> */}
          </m.div>

          {/* =====================================
              IMAGE + MAIN CONTENT
          ====================================== */}

          <div className="mt-12 grid grid-cols-1 items-center gap-11 sm:mt-16 sm:gap-14 lg:mt-[5vw] lg:grid-cols-[48%_52%] lg:gap-0">
            {/* IMAGE */}

            <m.div
              variants={sectionReveal}
              initial={initial}
              whileInView="show"
              viewport={viewport}
              className="relative w-full lg:pr-[5vw]"
            >
              <div className="relative">
                {/* Decorative frame */}
                <div className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 border border-[#bb8753]/50 sm:translate-x-4 sm:translate-y-4" />

                {/* Image container */}
                <div className="relative aspect-[1.05/1] w-full overflow-hidden bg-[#172441] sm:aspect-[1.15/1] lg:aspect-[1.08/1]">
                  {/* Image zoom */}
                  <m.div variants={imageScale} className="absolute inset-0">
                    <Image
                      src={data.image}
                      alt={data.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1023px) 100vw, 48vw"
                      className="object-cover object-center"
                    />
                  </m.div>

                  {/* Image reveal overlay */}
                  <m.div
                    variants={imageReveal}
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-20 origin-right bg-[#172441]"
                  />

                  {/* Image gradient */}
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#172441]/25 via-transparent to-transparent" />

                  {/* Inner border */}
                  <div className="pointer-events-none absolute inset-3 border border-white/30 sm:inset-4" />

                  {/* Gold accent */}
                  <m.span
                    variants={lineReveal}
                    className="absolute right-0 bottom-0 z-10 h-0.5 w-20 origin-right bg-[#bb8753] sm:w-28"
                  />
                </div>
              </div>

              {/* Image caption */}
              <m.div
                variants={fadeUp}
                className="mt-6 flex items-center justify-between lg:pr-[5vw]"
              >
                <p className="font-secondary text-[9px] tracking-[0.15em] text-[#4f5360]/70 uppercase sm:text-[11px] lg:text-[12px]">
                  {data.imageCaption}
                </p>

                <span className="h-px w-10 bg-[#bb8753]/50 sm:w-16" />
              </m.div>
            </m.div>

            {/* CONTENT */}

            <m.div
              variants={sectionReveal}
              initial={initial}
              whileInView="show"
              viewport={viewport}
              className="flex flex-col justify-center lg:pl-[3.5vw]"
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <m.span variants={lineReveal} className="h-px w-7 origin-left bg-[#bb8753]" />

                <m.p
                  variants={fadeUp}
                  className="font-secondary text-[10px] font-medium tracking-[0.17em] text-[#4f5360] uppercase sm:text-[12px] lg:text-[13px]"
                >
                  {data.content.eyebrow}
                </m.p>
              </div>

              {/* Heading */}
              <m.h2
                variants={contentReveal}
                className="font-primary mt-6 max-w-162.5 text-[clamp(36px,5vw,56px)] leading-[1.09] font-normal tracking-[-0.04em] text-[#172441] sm:mt-7 lg:mt-[2vw]"
              >
                <MaskLine>{data.content.heading.lineOne}</MaskLine>

                <MaskLine className="text-[#bb8753]">{data.content.heading.lineTwo}</MaskLine>

                <MaskLine>{data.content.heading.lineThree}</MaskLine>
              </m.h2>

              {/* Paragraphs */}
              <div className="mt-7 max-w-162.5 space-y-5 sm:mt-8 sm:space-y-6 lg:mt-[2.3vw]">
                {data.content.paragraphs.map((paragraph, index) => (
                  <m.p
                    key={index}
                    variants={fadeUp}
                    className="font-secondary text-[13px] leading-[1.85] font-normal text-[#29344b] sm:text-[15px] lg:text-[16px]"
                  >
                    {paragraph}
                  </m.p>
                ))}
              </div>

              {/* Closing statement */}
              <m.div variants={fadeUp} className="relative mt-8 pl-4 sm:mt-9 sm:pl-5 lg:mt-[2.5vw]">
                <span className="absolute top-0 bottom-0 left-0 w-px bg-[#bb8753]" />

                <p className="font-primary max-w-140 text-[20px] leading-[1.4] tracking-[-0.3px] text-[#172441] sm:text-[24px] lg:text-[26px]">
                  {data.content.closingStatement.lineOne}{' '}
                  <span className="relative inline-block text-[#bb8753]">
                    {data.content.closingStatement.lineTwo}

                    <span className="absolute -bottom-1 left-0 h-px w-full bg-[#bb8753]/50" />
                  </span>
                </p>
              </m.div>
            </m.div>
          </div>

          {/* =====================================
              PHILOSOPHY
          ====================================== */}

          <m.div
            variants={sectionReveal}
            initial={initial}
            whileInView="show"
            viewport={viewport}
            className="relative mt-16 pt-8 sm:mt-20 sm:pt-10 lg:mt-[4vw] lg:pt-[2vw]"
          >
            {/* Top divider */}
            <m.span
              variants={lineReveal}
              className="absolute top-0 left-0 h-px w-full origin-left bg-[#172441]/15"
            />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0">
              {data.philosophy.map((item, index) => (
                <m.div
                  key={item.number}
                  variants={fadeUp}
                  className={`group relative ${
                    index === 0
                      ? 'sm:border-r sm:border-[#172441]/10 sm:pr-6 lg:pr-[3vw]'
                      : index === data.philosophy.length - 1
                        ? 'sm:pl-6 lg:pl-[3vw]'
                        : 'sm:border-r sm:border-[#172441]/10 sm:px-6 lg:px-[3vw]'
                  }`}
                >
                  {/* Title */}
                  <div className="flex items-center gap-2.5">
                    <span className="font-secondary flex h-5 min-w-5 items-center justify-center bg-[#bb8753] px-1 text-[9px] leading-none font-medium tracking-[0.02em] text-white">
                      {item.number}
                    </span>

                    <p className="font-secondary text-[10px] tracking-[0.16em] text-[#4f5360] uppercase transition-colors duration-300 group-hover:text-[#bb8753] sm:text-[11px] lg:text-[12px]">
                      {item.title}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="font-primary mt-4 max-w-82.5 text-[20px] leading-[1.35] tracking-[-0.02em] text-[#172441] sm:text-[21px] lg:text-[23px]">
                    {item.description}
                  </p>

                  {/* Small accent */}
                  <span className="relative mt-6 block h-px w-8 bg-[#bb8753] transition-[width] duration-300 ease-out group-hover:w-12" />
                </m.div>
              ))}
            </div>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
