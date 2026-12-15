'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

interface ProjectBannerProps {
  project: {
    hero?: {
      bannerImage: string;
      eyebrow?: string;
      title?: string;
      location?: string;
      // visualLabel?: string;
      bhkText?: string;
    };

    overview?: {
      stats?: {
        value: string;
        label: string;
      }[];
    };
  };
}

export default function ProjectBanner({ project }: ProjectBannerProps) {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const hero = project.hero;

  useEffect(() => {
    setMounted(true);

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!hero) return null;

  const reveal = (delay: number) =>
    `transition-all duration-1000 ease-out ${
      mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
    } [transition-delay:${delay}ms]`;

  const stats = project.overview?.stats?.slice(0, 3) ?? [];

  return (
    <section className="bg-brand-navy relative h-screen min-h-160 w-full overflow-hidden">
      {/* =========================================================
          BACKGROUND IMAGE
          Slow zoom on load + subtle scroll parallax
      ========================================================= */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.18}px, 0)`,
        }}
      >
        <div
          className={`relative h-full w-full transition-transform duration-3000 ease-out ${
            mounted ? 'scale-100' : 'scale-125'
          }`}
        >
          <Image
            src={hero.bannerImage}
            alt={hero.title?.replace(/\n/g, ' ') || 'Project'}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[58%_center] md:object-center"
          />
        </div>
      </div>

      {/* =========================================================
          BRAND OVERLAYS
      ========================================================= */}

      {/* Left readability gradient */}
      {/* Left readability gradient */}
      <div
        aria-hidden="true"
        className="from-brand-navy/45 via-brand-navy/15 pointer-events-none absolute inset-0 bg-linear-to-r to-transparent"
      />

      {/* Bottom readability gradient */}
      <div
        aria-hidden="true"
        className="from-brand-navy/45 via-brand-navy/10 pointer-events-none absolute inset-0 bg-linear-to-t to-transparent"
      />

      {/* Top subtle darkening */}
      <div aria-hidden="true" className="bg-brand-navy/5 pointer-events-none absolute inset-0" />

      {/* Gold atmospheric glow */}
      <div
        aria-hidden="true"
        className="bg-brand-gold/15 pointer-events-none absolute top-1/3 -right-40 h-120 w-120 rounded-full blur-3xl"
      />

      {/* =========================================================
          CONTENT
      ========================================================= */}
      {/* =========================================================
    CONTENT
========================================================= */}
      <div
        className="relative z-10 flex h-full flex-col justify-start px-6 pt-[18vh] md:justify-center md:px-14 md:pt-0"
        style={{
          opacity: Math.max(0, 1 - scrollY / 600),
        }}
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          {hero.eyebrow && (
            <p
              className={`text-brand-gold mb-3 text-[10px] font-bold tracking-[0.35em] uppercase md:mb-4 md:text-xs ${reveal(
                250,
              )}`}
            >
              {hero.eyebrow}
            </p>
          )}

          {/* Main heading */}
          {hero.title && (
            <h1
              className={`max-w-212.5 text-5xl leading-[0.96] font-light tracking-[-0.045em] whitespace-pre-line text-white sm:text-6xl md:text-7xl lg:text-[82px] ${reveal(
                450,
              )}`}
            >
              {hero.title}
            </h1>
          )}

          {/* Supporting information */}
          {hero.location && (
            <div
              className={`mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 md:mt-6 ${reveal(650)}`}
            >
              <span className="text-[9px] font-medium tracking-[0.22em] text-white/75 uppercase md:text-[10px]">
                {hero.location}
              </span>
            </div>
          )}

          {/* CTA */}
          <div className={`mt-6 flex flex-wrap gap-3 md:mt-9 ${reveal(850)}`}>
            <a
              href="#enquire"
              className="group bg-brand-gold text-brand-navy hover:bg-brand-gold/90 relative overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
            >
              <span className="relative z-10">Book a Site Visit</span>

              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-700 group-hover:translate-x-full"
              />
            </a>
          </div>
        </div>
      </div>

      {/* =========================================================
          STATS BAR
      ========================================================= */}
      {stats.length > 0 && (
        <div
          className={`absolute inset-x-0 bottom-0 z-10 px-6 pb-7 md:px-14 md:pb-9 ${reveal(1100)}`}
        >
          <div className="grid max-w-3xl grid-cols-3 overflow-hidden rounded-2xl border border-white/15 bg-transparent p-4 backdrop-blur-md md:p-5">
            {stats.map((stat, index) => (
              <div
                key={`${stat.label}-${index}`}
                className={`text-center md:text-left ${
                  index > 0 ? 'border-l border-white/10 pl-3 md:pl-5' : ''
                }`}
              >
                <p className="text-lg font-semibold tracking-tight text-white md:text-2xl">
                  {stat.value}
                </p>

                <p className="mt-1 text-[9px] tracking-[0.18em] text-white/55 uppercase md:text-[10px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================
          BHK INFORMATION
      ========================================================= */}
      {hero.bhkText && (
        <div
          className={`absolute right-6 bottom-7 z-10 hidden max-w-75 text-right md:right-14 md:block ${reveal(
            1200,
          )}`}
        >
          <p className="text-[11px] leading-relaxed tracking-wide text-white/75 md:text-xs">
            {hero.bhkText}
          </p>
        </div>
      )}

      {/* =========================================================
          SCROLL CUE
      ========================================================= */}
      <div className="absolute right-8 bottom-8 z-10 hidden flex-col items-center gap-2 text-white/60 lg:flex">
        <span className="text-[9px] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>

        <span className="bg-brand-gold/70 h-12 w-px animate-pulse" />
      </div>
    </section>
  );
}
