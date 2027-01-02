'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface Tab {
  id: string;
  label: string;
  image: string;
  text: string;
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function LivingApproach({ tabs }: { tabs: readonly Tab[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);
  const [inView, setInView] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tapped = useRef(false);

  // One observer: reveals the row once, and pauses auto-change while off screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.intersectionRatio >= 0.14) setRevealed(true);
      },
      { threshold: [0, 0.15] },
    );
    if (rowRef.current) observer.observe(rowRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto change tabs every 4 seconds (restarts after a tap)
  useEffect(() => {
    if (!inView || tabs.length < 2 || reducedMotion()) return;

    const timer = setTimeout(() => {
      const next = (tabs.findIndex((tab) => tab.id === activeTab) + 1) % tabs.length;
      setActiveTab(tabs[next].id);
    }, 4000);

    return () => clearTimeout(timer);
  }, [activeTab, tabs, inView]);

  // On mobile, scroll to a tab only when the visitor taps it
  useEffect(() => {
    if (!tapped.current) return;
    tapped.current = false;

    if (window.innerWidth < 1024) {
      tabRefs.current[activeTab]?.scrollIntoView({
        behavior: reducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  }, [activeTab]);

  const selectTab = (id: string) => {
    tapped.current = true;
    setActiveTab(id);
  };

  return (
    <section className="w-full bg-white px-3 py-8 sm:px-5 sm:py-12 lg:px-8 lg:py-16 min-[120rem]:py-24 min-[160rem]:py-32">
      <style>{'@keyframes la-in{from{opacity:0;transform:translateY(16px)}}'}</style>

      <div
        ref={rowRef}
        className={`mx-auto flex w-full max-w-375 flex-col gap-2 transition-[opacity,translate] duration-800 ease-[cubic-bezier(.22,1,.36,1)] lg:h-150 lg:flex-row lg:gap-3 min-[120rem]:h-170 min-[120rem]:max-w-416 min-[120rem]:gap-4 min-[160rem]:h-216 min-[160rem]:max-w-528 min-[160rem]:gap-5 ${
          revealed ? '' : 'motion-safe:translate-y-5 motion-safe:opacity-0'
        }`}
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
              className={`group relative flex min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-[#172344] text-white transition-[flex-grow,min-height] duration-700 ease-out motion-reduce:transition-none lg:min-h-0 ${
                isActive ? 'min-h-120 lg:grow-5' : 'min-h-20 lg:grow'
              }`}
            >
              <Image
                src={tab.image}
                alt={tab.label}
                fill
                sizes="(min-width: 160rem) 1400px, (min-width: 120rem) 1100px, (min-width: 1500px) 940px, (min-width: 1024px) 65vw, 100vw"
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
                <div className="relative p-5 pt-32 motion-safe:animate-[la-in_.5s_cubic-bezier(.22,1,.36,1)_.2s_backwards] sm:p-8 sm:pt-40 lg:w-[min(600px,48vw)] lg:p-10 min-[120rem]:w-180 min-[120rem]:p-14 min-[160rem]:w-230 min-[160rem]:p-20">
                  <span className="text-[56px] leading-none font-light text-[#e2c98e] lg:text-[80px] min-[120rem]:text-[96px] min-[160rem]:text-[128px]">
                    {number}
                  </span>
                  <h3 className="mt-2 text-[28px] leading-tight font-normal sm:text-[36px] min-[120rem]:text-[44px] min-[160rem]:text-[60px]">
                    {tab.label}
                  </h3>
                  <span className="mt-4 block h-0.5 w-12 bg-[#bb8753] min-[120rem]:w-16 min-[160rem]:mt-6 min-[160rem]:w-24" />
                  <p className="font-secondary mt-4 text-[14px] leading-[1.7] text-white/90 min-[120rem]:text-[17px] min-[160rem]:mt-6 min-[160rem]:text-[22px]">
                    {tab.text}
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  aria-expanded={false}
                  className="absolute inset-0 flex cursor-pointer items-center justify-between gap-4 px-5 lg:flex-col-reverse lg:justify-start lg:px-0 lg:py-7 min-[120rem]:py-9 min-[160rem]:gap-6 min-[160rem]:py-12"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-[13px] text-[#e2c98e] lg:hidden">{number}</span>
                    <span className="text-[17px] whitespace-nowrap lg:rotate-180 lg:text-[20px] lg:[writing-mode:vertical-rl] min-[120rem]:text-[24px] min-[160rem]:text-[32px]">
                      {tab.label}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#bb8753] text-[18px] text-[#e2c98e] transition-colors group-hover:bg-[#bb8753] group-hover:text-white min-[120rem]:h-11 min-[120rem]:w-11 min-[120rem]:text-[22px] min-[160rem]:h-14 min-[160rem]:w-14 min-[160rem]:text-[28px]"
                  >
                    +
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
