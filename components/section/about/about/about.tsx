'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

const tabs = [
  {
    id: 'aspirational',
    label: 'ASPIRATIONAL LIVING',
    image: '/images/about/philosophy/aspirational.webp',
    text: `As a forward-thinking company, we embrace the concept of aspirational living. We understand that a home is not merely a structure; it is a sanctuary where dreams are nurtured and passions thrive. With a keen eye for design and an understanding of modern lifestyles, we curate a diverse portfolio of properties that embody the essence of aspiration. From contemporary urban lofts to serene suburban retreats, our offerings cater to the varied desires and preferences of our discerning clientele.`,
  },
  {
    id: 'sustainable',
    label: 'SUSTAINABLE LIVING',
    image: '/images/about/philosophy/sustainable.webp',
    text: `We believe sustainable living is an essential part of creating meaningful homes. Thoughtful planning, responsible materials, natural light, ventilation and greener spaces come together to create environments that are comfortable today and considerate of tomorrow.`,
  },
  {
    id: 'vibrant',
    label: 'VIBRANT SPACES',
    image: '/images/about/philosophy/vibrant.webp',
    text: `Our spaces are designed around the way people actually live. From thoughtful layouts to inviting interiors, every detail is considered to create vibrant homes that encourage connection, comfort and everyday experiences.`,
  },
  {
    id: 'innovation',
    label: 'INNOVATION',
    image: '/images/about/philosophy/innovation.webp',
    text: `Innovation guides the way we imagine and create living spaces. We continuously explore better ideas, smarter solutions and contemporary design approaches to deliver homes that evolve with modern lifestyles.`,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function LivingApproach() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('aspirational');

  const activeContent = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <section className="w-full bg-white px-3 py-5 sm:px-5 sm:py-8 lg:px-[0.55vw] lg:py-[0.55vw]">
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : {
                opacity: 0,
                y: 20,
              }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.8,
          ease,
        }}
        className="relative mx-auto w-full overflow-hidden rounded-2xl bg-[#28231f] sm:rounded-[18px] lg:rounded-[20px]"
      >
        {/* =========================================
            BACKGROUND IMAGE
        ========================================== */}
        <div className="relative h-130 w-full sm:h-140 md:h-150 lg:h-130 xl:h-145">
          <motion.div
            key={activeContent.image}
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    scale: 1.03,
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
              ease,
            }}
            className="absolute inset-0"
          >
            <Image
              src={activeContent.image}
              alt={activeContent.label}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Overall dark tint */}
          <div className="absolute inset-0 bg-black/10" />

          {/* Bottom gradient */}
          <div className="absolute inset-x-0 bottom-0 h-[65%] bg-linear-to-t from-black/85 via-black/45 to-transparent" />

          {/* Slight left gradient */}
          <div className="absolute inset-y-0 left-0 w-[55%] bg-linear-to-r from-black/20 to-transparent" />
        </div>

        {/* =========================================
            BOTTOM CONTENT
        ========================================== */}
        <div className="absolute right-0 bottom-0 left-0 px-4 pb-5 sm:px-8 sm:pb-7 lg:px-[4.2%] lg:pb-[2.2vw]">
          {/* TABS */}
          <div className="scrollbar-hide flex w-full overflow-x-auto border-b border-white/10">
            <div className="flex min-w-max">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-5 py-3 text-[9px] font-medium tracking-[0.04em] whitespace-nowrap uppercase transition-all duration-300 sm:px-7 sm:py-3.5 sm:text-[10px] lg:px-[2.1vw] lg:text-[10px] ${
                      isActive
                        ? 'bg-[#172344] text-white'
                        : 'bg-white/10 text-white/80 backdrop-blur-[2px] hover:bg-white/20'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* DESCRIPTION */}
          <motion.div
            key={activeContent.id}
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 8,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
              ease,
            }}
            className="mt-3 max-w-175 sm:mt-4 lg:max-w-180"
          >
            <p className="font-secondary text-[10px] leading-normal font-normal text-white/90 sm:text-[11px] sm:leading-[1.55] md:text-[12px] lg:text-[11px] xl:text-[12px]">
              {activeContent.text}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
