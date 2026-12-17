'use client';

import { useEffect, useRef, useState } from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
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
        <m.span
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
        </m.span>
      )}
    </span>
  );
}

type Feature = {
  id: string;
  title: string;
  short: string;
  content: string;
  icon: string;
};

const features: readonly Feature[] = [
  {
    id: '01',
    title: 'Infinite Flow',
    short: 'Flow',
    content:
      'Every Infinihome is designed with efficient layouts that eliminate space wastage, ensuring seamless movement and purposeful living.',
    icon: 'M3 8c3-3 6 3 9 0s6-3 9 0M3 16c3-3 6 3 9 0s6-3 9 0',
  },
  {
    id: '02',
    title: 'Infinite Quality',
    short: 'Quality',
    content:
      'Built with superior materials and premium fittings, each home reflects our unwavering commitment to long-lasting quality.',
    icon: 'M6 4h12l3 5-9 11L3 9zM3 9h18M9 9l3 11 3-11',
  },
  {
    id: '03',
    title: 'Infinite Comfort',
    short: 'Comfort',
    content:
      'Thoughtfully planned interiors with future-ready design and smart features offer enhanced security, flexibility, and ease of living.',
    icon: 'M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2',
  },
  {
    id: '04',
    title: 'Infinite Joy',
    short: 'Joy',
    content:
      'From curated amenities to vibrant community spaces, everything is designed to inspire happiness and everyday well-being.',
    icon: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19',
  },
  {
    id: '05',
    title: 'Infinite Peace',
    short: 'Peace',
    content:
      'Vaastu-aligned planning brings a sense of harmony, balance, and positive energy to every corner of your home.',
    icon: 'M5 19C5 10 11 5 20 4c0 10-5 16-13 15M4 21c2-5 6-8 10-10',
  },
];

/* -----------------------------------------
   INFINITY TRACK GEOMETRY
   A lemniscate (∞) drawn in an 800 x 300 box.
------------------------------------------ */

const W = 800;
const H = 300;
const A = 360;

function point(t: number) {
  const d = 1 + Math.sin(t) ** 2;
  return {
    x: W / 2 + (A * Math.cos(t)) / d,
    y: H / 2 + (A * Math.sin(t) * Math.cos(t)) / d,
  };
}

const PATH = Array.from({ length: 241 }, (_, i) => {
  const p = point((i / 240) * Math.PI * 2);
  return `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
}).join(' ');

/* Nodes run left to right: tip, crest, centre, trough, tip */
const CREST = Math.asin(1 / Math.sqrt(3));
const NODES = [Math.PI, Math.PI - CREST, Math.PI / 2, CREST, 0].map(point);

const INTERVAL = 6; // seconds per slide

/* -----------------------------------------
   COMPONENT
------------------------------------------ */

export default function InfiniteCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  const touchX = useRef<number | null>(null);

  const reduced = useReducedMotion();
  const total = features.length;
  const current = features[active];

  const running = playing && !hovered && !reduced;

  const prev = () => {
    setActive((i) => (i - 1 + total) % total);
  };

  const next = () => {
    setActive((i) => (i + 1) % total);
  };

  /*
   * Automatic carousel.
   *
   * The timeout is recreated every time:
   * - active changes
   * - autoplay is enabled/disabled
   * - mouse enters/leaves
   * - reduced motion changes
   */
  useEffect(() => {
    if (!running) return;

    const timer = window.setTimeout(() => {
      setActive((i) => (i + 1) % total);
    }, INTERVAL * 1000);

    return () => window.clearTimeout(timer);
  }, [active, running, total]);

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="w-full bg-white px-4 py-10 text-[#172441] sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="mx-auto w-full max-w-310">
          {/* Heading (unchanged) */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="bg-brand-gold h-px w-8" />
              <p className="font-secondary text-brand-gold text-[11px] font-medium tracking-[0.2em] uppercase">
                The Infinihome promise
              </p>
              <span className="bg-brand-gold h-px w-8" />
            </div>

            <h2 className="font-primary mx-auto mt-5 max-w-190 text-[clamp(28px,3.6vw,50px)] leading-[1.1] font-normal tracking-[-0.035em]">
              <GlassText>Here’s what you can expect from an </GlassText>
              <GlassText>
                <span className="text-[#bb8753] italic">Infinihome</span>
              </GlassText>
            </h2>
          </div>

          {/* Showcase panel */}
          <div
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
              touchX.current = null;
            }}
            className="bg-brand-navy mt-7 overflow-hidden rounded-2xl border border-white/10 text-white shadow-[0_24px_50px_-28px_rgba(11,31,58,0.6)] lg:mt-9"
          >
            {/* gold top hairline */}
            <div
              aria-hidden
              className="h-px w-full bg-linear-to-r from-transparent via-[#bb8753]/70 to-transparent"
            />

            <div className="grid items-center gap-2 px-5 pt-5 pb-6 sm:px-8 sm:pt-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 lg:px-14 lg:py-10">
              {/* Infinity track */}
              <div className="relative mx-auto aspect-800/300 w-full max-w-170 lg:max-w-none">
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="absolute inset-0 h-full w-full overflow-visible"
                  fill="none"
                  aria-hidden
                >
                  <path d={PATH} stroke="#bb8753" strokeOpacity="0.35" strokeWidth="1.25" />
                  {!reduced && (
                    <circle r="3.5" fill="#d9a771" opacity="0.9">
                      <animateMotion dur="16s" repeatCount="indefinite" path={PATH} />
                    </circle>
                  )}
                </svg>

                {NODES.map((node, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={features[i].id}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-label={features[i].title}
                      aria-pressed={isActive}
                      style={{ left: `${(node.x / W) * 100}%`, top: `${(node.y / H) * 100}%` }}
                      className="group absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a771] sm:h-12 sm:w-12"
                    >
                      <span
                        className={`flex items-center justify-center rounded-full border transition-all duration-500 ${
                          isActive
                            ? 'h-9 w-9 border-[#d9a771] bg-[#bb8753] text-white sm:h-12 sm:w-12 lg:h-14 lg:w-14'
                            : 'h-2.5 w-2.5 border-[#bb8753] bg-[#0e1b33] group-hover:bg-[#bb8753] sm:h-3 sm:w-3'
                        }`}
                      >
                        {isActive && <Icon d={features[i].icon} className="h-1/2 w-1/2" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active content */}
              <div className="flex flex-col justify-between text-center lg:min-h-64 lg:text-left">
                <m.div
                  key={current.id}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="min-h-40 sm:min-h-36 lg:min-h-0"
                >
                  <p className="font-secondary text-[12px] font-medium tracking-[0.14em] text-[#d9a771] tabular-nums">
                    {current.id} / {String(total).padStart(2, '0')}
                  </p>
                  <h3 className="font-primary mt-2 text-[26px] leading-tight tracking-[-0.02em] sm:text-[30px] lg:text-[42px]">
                    {current.title}
                  </h3>
                  <p className="font-secondary mx-auto mt-3 max-w-120 text-[14px] leading-[1.7] text-white/70 sm:text-[15px] lg:mx-0 lg:text-[17px] lg:leading-[1.75]">
                    {current.content}
                  </p>
                </m.div>

                <div className="mt-5 flex items-center justify-center gap-2 lg:mt-8 lg:justify-start">
                  <RoundButton label="Previous" onClick={prev}>
                    <Icon d="M20 12H4M10 6l-6 6 6 6" className="h-4 w-4" />
                  </RoundButton>
                  <RoundButton label="Next" onClick={next}>
                    <Icon d="M4 12h16M14 6l6 6-6 6" className="h-4 w-4" />
                  </RoundButton>
                  {!reduced && (
                    <RoundButton
                      label={playing ? 'Pause slideshow' : 'Play slideshow'}
                      onClick={() => setPlaying((p) => !p)}
                    >
                      <Icon
                        d={playing ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'}
                        className="h-3.5 w-3.5"
                      />
                    </RoundButton>
                  )}
                </div>
              </div>
            </div>

            {/* Tab strip with progress */}
            <div className="grid grid-cols-5 border-t border-white/10">
              {features.map((feature, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={feature.title}
                    aria-pressed={isActive}
                    className="group relative px-1 py-3.5 text-center transition-colors not-first:border-l not-first:border-white/10 hover:bg-white/3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d9a771] sm:py-4 lg:py-5"
                  >
                    <span className="absolute inset-x-0 top-0 h-0.5 bg-transparent">
                      {isActive && (
                        <m.span
                          key={`${active}-${running}`}
                          className="absolute inset-0 origin-left bg-[#bb8753]"
                          initial={{ scaleX: running ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: running ? INTERVAL : 0, ease: 'linear' }}
                        />
                      )}
                    </span>
                    <span
                      className={`font-primary block text-[12px] transition-colors sm:text-[15px] lg:text-[17px] ${
                        isActive ? 'text-white' : 'text-white/45 group-hover:text-[#d9a771]'
                      }`}
                    >
                      <span className="hidden sm:inline">{feature.title}</span>
                      <span className="sm:hidden">{feature.short}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}

function Icon({ d, className = '' }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

function RoundButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors duration-300 hover:border-[#bb8753] hover:bg-[#bb8753] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a771]"
    >
      {children}
    </button>
  );
}
