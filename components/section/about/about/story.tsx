'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

export default function OurStory() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-[4.2vw] lg:py-[3.2vw]">
      <div className="w-full">
        {/* =========================================
            HEADER
        ========================================== */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.9,
            ease,
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="h-px w-5 bg-[#737174] sm:w-7 lg:w-8" />

            <p className="font-secondary text-[9px] font-medium tracking-[0.08em] text-[#35384a] uppercase sm:text-[10px] lg:text-[11px]">
              Our Story
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="mt-1 max-w-250 text-[42px] leading-[1.04] font-normal tracking-[-1.5px] text-[#18233f] sm:text-[52px] md:text-[62px] lg:text-[4.1vw] xl:text-[4vw]">
            Enriching lifestyles.
            <br />
            Creating vibrant spaces.
          </h1>
        </motion.div>

        {/* =========================================
            MAIN CONTENT
        ========================================== */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 sm:mt-12 sm:gap-12 lg:mt-[2.8vw] lg:grid-cols-[55%_45%] lg:gap-0">
          {/* =====================================
              LEFT CONTENT
          ====================================== */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: -30,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              ease,
            }}
            className="flex flex-col justify-start lg:pt-[3.3vw] lg:pr-[7vw]"
          >
            {/* Intro Heading */}
            <h2 className="max-w-162.5 text-[28px] leading-[1.12] font-normal tracking-[-0.5px] text-[#18233f] sm:text-[34px] md:text-[38px] lg:text-[2.15vw] xl:text-[32px]">
              Aspirational living. Sustainable
              <br className="hidden lg:block" />
              thinking. Vibrant spaces.
            </h2>

            {/* Paragraph 1 */}
            <p className="font-secondary mt-9 max-w-147.5 text-[13px] leading-[1.65] font-normal text-[#29344b] sm:mt-10 sm:text-[14px] lg:mt-[3vw] lg:text-[13px] xl:text-[14px]">
              At Infinium, we are more than a real estate company. We are passionate advocates of
              aspirational and sustainable living, creating vibrant and positive communities that
              reflect the dreams and aspirations of our customers.
            </p>

            {/* Paragraph 2 */}
            <p className="font-secondary mt-7 max-w-147.5 text-[13px] leading-[1.65] font-normal text-[#29344b] sm:mt-8 sm:text-[14px] lg:mt-[2.5vw] lg:text-[13px] xl:text-[14px]">
              Through thoughtful design, innovation, and personalized service, we create homes and
              neighbourhoods that combine comfort, sustainability, and a strong sense of belonging.
            </p>
          </motion.div>

          {/* =====================================
              IMAGE
          ====================================== */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.96,
                  }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1,
              ease,
            }}
            className="relative w-full overflow-hidden lg:mt-0 lg:pl-[1vw]"
          >
            <div className="relative aspect-[1.65/1] w-full overflow-hidden sm:aspect-1.75/1 lg:aspect-[1.6/1]">
              <Image
                src="/images/about/about.webp"
                alt="Infinium aspirational and sustainable living space"
                fill
                priority
                sizes="
                  (max-width: 639px) 100vw,
                  (max-width: 1023px) 100vw,
                  45vw
                "
                className="object-cover object-center transition-transform duration-1000 hover:scale-[1.015]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
