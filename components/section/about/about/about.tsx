'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const tabs = [
  {
    id: 'aspirational',
    label: 'Aspirational Living',
    image: '/images/about/philosophy/aspirational.webp',
    text: `As a forward-thinking company, we embrace the concept of aspirational living. We understand that a home is not merely a structure; it is a sanctuary where dreams are nurtured and passions thrive. With a keen eye for design and an understanding of modern lifestyles, we curate a diverse portfolio of properties that embody the essence of aspiration. From contemporary urban lofts to serene suburban retreats, our offerings cater to the varied desires and preferences of our discerning clientele.`,
  },
  {
    id: 'sustainable',
    label: 'Sustainable Living',
    image: '/images/about/philosophy/sustainable.webp',
    text: `We believe sustainable living is an essential part of creating meaningful homes. Thoughtful planning, responsible materials, natural light, ventilation and greener spaces come together to create environments that are comfortable today and considerate of tomorrow.`,
  },
  {
    id: 'vibrant',
    label: 'Vibrant Spaces',
    image: '/images/about/philosophy/vibrant.webp',
    text: `Our spaces are designed around the way people actually live. From thoughtful layouts to inviting interiors, every detail is considered to create vibrant homes that encourage connection, comfort and everyday experiences.`,
  },
  {
    id: 'innovation',
    label: 'Innovation',
    image: '/images/about/philosophy/innovation.webp',
    text: `Innovation guides the way we imagine and create living spaces. We continuously explore better ideas, smarter solutions and contemporary design approaches to deliver homes that evolve with modern lifestyles.`,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function LivingApproach() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('aspirational');

  const tabRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Auto change tabs
  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      setActiveTab((currentTab) => {
        const currentIndex = tabs.findIndex(
          (tab) => tab.id === currentTab
        );

        const nextIndex = (currentIndex + 1) % tabs.length;

        return tabs[nextIndex].id;
      });
    }, 4000); // Change tab every 4 seconds

    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  // Auto scroll active tab into view on mobile
  useEffect(() => {
    if (shouldReduceMotion) return;

    const element = tabRefs.current[activeTab];

    if (!element) return;

    if (window.innerWidth < 1024) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [activeTab, shouldReduceMotion]);

  return (
    <section className="w-full bg-white px-3 py-8 sm:px-5 sm:py-12 lg:px-8 lg:py-16">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease }}
        className="mx-auto flex w-full max-w-375 flex-col gap-2 lg:h-150 lg:flex-row lg:gap-3"
      >
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;
          const number = String(index + 1).padStart(2, '0');

          return (
            <div
              key={tab.id}
              ref={(element) => {
                tabRefs.current[tab.id] = element;
              }}
              className={`group relative flex min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-[#172344] text-white transition-all duration-700 ease-out motion-reduce:transition-none ${
                isActive
                  ? 'min-h-120 lg:min-h-0 lg:grow-5'
                  : 'min-h-20 lg:min-h-0 lg:grow'
              }`}
            >
              <Image
                src={tab.image}
                alt={tab.label}
                fill
                sizes="(max-width: 1023px) 100vw, 65vw"
                className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />

              <div
                className={`absolute inset-0 transition-colors duration-700 ${
                  isActive
                    ? 'bg-linear-to-t from-[#0B1F3A] via-[#0B1F3A]/60 to-transparent'
                    : 'bg-[#0B1F3A]/55 group-hover:bg-[#0B1F3A]/35'
                }`}
              />

              {isActive ? (
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2,
                    ease,
                  }}
                  className="relative p-5 pt-32 sm:p-8 sm:pt-40 lg:w-[min(600px,48vw)] lg:p-10"
                >
                  <span className="text-[56px] leading-none font-light text-[#e2c98e] lg:text-[80px]">
                    {number}
                  </span>

                  <h3 className="mt-2 text-[28px] leading-tight font-normal sm:text-[36px]">
                    {tab.label}
                  </h3>

                  <span className="mt-4 block h-0.5 w-12 bg-[#bb8753]" />

                  <p className="font-secondary mt-4 text-[14px] leading-[1.7] text-white/90">
                    {tab.text}
                  </p>
                </motion.div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-expanded={isActive}
                  className="absolute inset-0 flex cursor-pointer items-center justify-between gap-4 px-5 lg:flex-col-reverse lg:justify-start lg:px-0 lg:py-7"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-[13px] text-[#e2c98e] lg:hidden">
                      {number}
                    </span>

                    <span className="text-[17px] whitespace-nowrap lg:rotate-180 lg:text-[20px] lg:[writing-mode:vertical-rl]">
                      {tab.label}
                    </span>
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#bb8753] text-[18px] text-[#e2c98e] transition-colors group-hover:bg-[#bb8753] group-hover:text-white">
                    +
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}