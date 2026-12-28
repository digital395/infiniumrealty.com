'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface Tab {
  id: string;
  label: string;
  image: string;
  text: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function LivingApproach({ tabs }: { tabs: readonly Tab[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);
  const tabRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tapped = useRef(false);

  // Auto change tabs every 4 seconds (restarts after a tap)
  useEffect(() => {
    if (shouldReduceMotion || tabs.length < 2) return;

    const timer = setTimeout(() => {
      const next = (tabs.findIndex((tab) => tab.id === activeTab) + 1) % tabs.length;
      setActiveTab(tabs[next].id);
    }, 4000);

    return () => clearTimeout(timer);
  }, [activeTab, tabs, shouldReduceMotion]);

  // On mobile, scroll to a tab only when the visitor taps it
  useEffect(() => {
    if (!tapped.current) return;
    tapped.current = false;

    if (window.innerWidth < 1024) {
      tabRefs.current[activeTab]?.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  }, [activeTab, shouldReduceMotion]);

  const selectTab = (id: string) => {
    tapped.current = true;
    setActiveTab(id);
  };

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
                isActive ? 'min-h-120 lg:min-h-0 lg:grow-5' : 'min-h-20 lg:min-h-0 lg:grow'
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
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2, ease }}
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
                  onClick={() => selectTab(tab.id)}
                  aria-expanded={false}
                  className="absolute inset-0 flex cursor-pointer items-center justify-between gap-4 px-5 lg:flex-col-reverse lg:justify-start lg:px-0 lg:py-7"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-[13px] text-[#e2c98e] lg:hidden">{number}</span>
                    <span className="text-[17px] whitespace-nowrap lg:rotate-180 lg:text-[20px] lg:[writing-mode:vertical-rl]">
                      {tab.label}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#bb8753] text-[18px] text-[#e2c98e] transition-colors group-hover:bg-[#bb8753] group-hover:text-white"
                  >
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
