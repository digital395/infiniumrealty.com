'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';

export interface AmenitySlide {
  name: string;
  image: string;
}

export interface AmenityGroup {
  title: string;
  items: string[];
}

export interface ProjectAmenitiesProps {
  eyebrow?: string;
  title?: string;
  headline?: string;
  slides?: AmenitySlide[];
  groups: AmenityGroup[];
}

const GOLD = '#b48843';
const SLIDE_SECONDS = 6;

export default function ProjectAmenities({
  eyebrow = 'LIFESTYLE & AMENITIES',
  title = 'More room for life.',
  headline,
  slides = [],
  groups,
}: ProjectAmenitiesProps) {
  const [tab, setTab] = useState<number>(-1); // -1 = all
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const visible = useMemo(
    () => (tab === -1 ? groups.flatMap((g) => g.items) : (groups[tab]?.items ?? [])),
    [tab, groups],
  );

  const hasSlides = slides.length > 0;
  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  // only mount the current image and its neighbours
  const shouldMount = (i: number) =>
    i === index ||
    i === (index + 1) % slides.length ||
    i === (index - 1 + slides.length) % slides.length;

  const tiles = [
    { label: 'All', count: total, key: -1 },
    ...groups.map((g, i) => ({ label: g.title, count: g.items.length, key: i })),
  ];

  return (
    <section className="bg-update w-full px-6 py-16 text-[#071a38] md:px-12 md:py-24 lg:px-[46px] lg:py-[86px]">
      <style>{`
        @keyframes am-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes am-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .am-list::-webkit-scrollbar { width: 3px; }
        .am-list::-webkit-scrollbar-thumb { background: rgba(7,26,56,.25); }
        @media (prefers-reduced-motion: reduce) {
          .am-fill, .am-row { animation: none !important; }
          .am-fill { transform: scaleX(1) !important; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1520px]">
        {/* HEADER */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            {eyebrow && (
              <p className="text-[8px] font-medium tracking-[0.2em] text-[#071a38]/75 uppercase md:text-[9px]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-5 text-[42px] leading-[1] font-light tracking-[-0.045em] whitespace-pre-line sm:text-[50px] md:text-[58px] lg:text-[62px]">
                {title}
              </h2>
            )}
          </div>

          {headline && (
            <p
              className="max-w-[320px] border-l-2 pl-4 text-[13px] leading-snug font-light tracking-[0.01em] text-[#071a38]/80 md:text-[14px]"
              style={{ borderColor: GOLD }}
            >
              {headline}
            </p>
          )}
        </div>

        <div
          className={`mt-12 grid gap-10 md:mt-16 ${
            hasSlides ? 'lg:grid-cols-[1.15fr_0.85fr] lg:gap-14' : ''
          }`}
        >
          {/* STAGE */}
          {hasSlides && (
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#071a38] lg:aspect-auto lg:min-h-[600px]"
            >
              {slides.map((s, i) =>
                shouldMount(i) ? (
                  <Image
                    key={s.image}
                    src={s.image}
                    alt={s.name}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className={`object-cover transition-opacity duration-[900ms] ease-out ${
                      i === index ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ) : null,
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071a38]/80 via-[#071a38]/10 to-transparent" />

              {/* counter */}
              <p className="absolute top-5 right-5 text-[10px] font-medium tracking-[0.2em] text-white/80 md:text-[11px]">
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </p>

              {/* caption + controls */}
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <div className="flex items-end justify-between gap-4">
                  <div
                    key={index}
                    className="am-row"
                    style={{ animation: 'am-in .7s ease-out both' }}
                  >
                    <p
                      className="text-[8px] font-medium tracking-[0.2em] uppercase md:text-[9px]"
                      style={{ color: '#f6c77a' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <p className="mt-2 text-[24px] leading-tight font-light tracking-[-0.02em] text-white md:text-[32px]">
                      {slides[index].name}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous photo"
                      className="flex h-10 w-10 items-center justify-center border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-[#071a38]"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next photo"
                      className="flex h-10 w-10 items-center justify-center border border-white/40 text-white transition-colors duration-300 hover:bg-white hover:text-[#071a38]"
                    >
                      →
                    </button>
                  </div>
                </div>

                {/* progress ticks (the active one fills, then advances) */}
                <div className="mt-5 flex gap-1.5">
                  {slides.map((s, i) => (
                    <button
                      key={s.image}
                      type="button"
                      aria-label={`Show ${s.name}`}
                      onClick={() => setIndex(i)}
                      className="relative h-[3px] flex-1 overflow-hidden bg-white/25"
                    >
                      {i < index && <span className="absolute inset-0 bg-white/80" />}
                      {i === index && (
                        <span
                          key={`fill-${index}`}
                          className="am-fill absolute inset-0 origin-left bg-white"
                          style={{
                            animation: `am-fill ${SLIDE_SECONDS}s linear forwards`,
                            animationPlayState: paused ? 'paused' : 'running',
                          }}
                          onAnimationEnd={next}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* INDEX */}
          <div>
            {/* count tiles = filters */}
            <div
              role="tablist"
              aria-label="Amenity categories"
              className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
            >
              {tiles.map((t) => {
                const active = tab === t.key;
                return (
                  <button
                    key={t.label}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(t.key)}
                    className={`border-t-2 pt-3 text-left transition-opacity duration-300 ${
                      active ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                    }`}
                    style={{ borderColor: active ? GOLD : 'rgba(7,26,56,.2)' }}
                  >
                    <span className="block text-[34px] leading-none font-light tracking-[-0.04em] md:text-[40px]">
                      {String(t.count).padStart(2, '0')}
                    </span>
                    <span className="mt-2 block text-[8px] font-medium tracking-[0.18em] uppercase md:text-[9px]">
                      {t.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* list */}
            <div
              key={tab}
              className="am-list mt-8 max-h-[460px] overflow-y-auto pr-3 lg:max-h-[470px]"
            >
              <ul className="grid grid-cols-1 xl:grid-cols-2 xl:gap-x-8">
                {visible.map((item, i) => (
                  <li
                    key={`${item}-${i}`}
                    className="am-row group grid grid-cols-[34px_1fr] items-start border-t border-[#071a38]/15 py-3.5"
                    style={{
                      animation: 'am-in .5s ease-out both',
                      animationDelay: `${Math.min(i, 14) * 25}ms`,
                    }}
                  >
                    <span className="pt-[3px] text-[8px] font-medium tracking-[0.08em] text-[#071a38]/45 md:text-[9px]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex items-start gap-3 text-[14px] leading-[1.35] font-light tracking-[-0.01em] md:text-[15px]">
                      <span
                        className="mt-[10px] h-px w-3 shrink-0 transition-all duration-300 group-hover:w-6"
                        style={{ background: GOLD }}
                      />
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
