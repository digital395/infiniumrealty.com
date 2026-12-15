'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GalleryData, GalleryImage } from '@/data/project';

const pad = (n: number) => String(n).padStart(2, '0');
const AUTOPLAY_MS = 5500;

const norm = (g: GalleryImage) => (typeof g === 'string' ? { src: g, title: undefined } : g);

/* ------------------------------ icons -------------------------------- */
const Arrow = ({ dir }: { dir: 'l' | 'r' }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d={dir === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Expand = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlayPause = ({ playing }: { playing: boolean }) =>
  playing ? (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="6" y="5" width="4" height="14" />
      <rect x="14" y="5" width="4" height="14" />
    </svg>
  ) : (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7 4.5v15l12-7.5z" />
    </svg>
  );

/* -------------------- top layer: wipes up into place ----------------- */
function Reveal({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOn(true), 1200); // safety net for cached images
    return () => clearTimeout(t);
  }, []);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 760px, 100vw"
      onLoad={() => requestAnimationFrame(() => setOn(true))}
      className="object-cover"
      style={{
        clipPath: on ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
        transform: on ? 'scale(1)' : 'scale(1.1)',
        transition:
          'clip-path 1s cubic-bezier(0.22, 1, 0.36, 1), transform 1.5s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    />
  );
}

/* ------------------------------ lightbox ----------------------------- */
function Lightbox({
  images,
  index,
  setIndex,
  label,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  setIndex: (i: number) => void;
  label: string;
  onClose: () => void;
}) {
  const item = norm(images[index]);

  const step = useCallback(
    (d: number) => setIndex((index + d + images.length) % images.length),
    [index, images.length, setIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, step]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title ?? label}
      className="fixed inset-0 z-[100] flex flex-col bg-brand-navy text-white"
    >
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <span className="hidden h-px w-10 bg-brand-gold sm:block" />
          <div>
            <p className="font-mono text-[8px] tracking-[0.3em] text-brand-gold">
              {label.toUpperCase()}
            </p>
            {item.title && <p className="mt-1 text-xs tracking-wide text-white/80">{item.title}</p>}
          </div>
        </div>

        <button
          onClick={onClose}
          className="flex h-8 items-center gap-2 border border-white/20 px-3 font-mono text-[8px] tracking-[0.2em] transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy"
        >
          CLOSE <span>×</span>
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <Image
          key={item.src}
          src={item.src}
          alt={item.title ?? label}
          fill
          sizes="100vw"
          quality={90}
          className="object-contain p-3 sm:p-8"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-navy/80 transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:left-6"
            >
              <Arrow dir="l" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-navy/80 transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:right-6"
            >
              <Arrow dir="r" />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-center gap-3 border-t border-white/10 py-2.5">
        <span className="font-mono text-[8px] tracking-[0.25em] text-brand-gold">
          {pad(index + 1)}
        </span>
        <span className="h-px w-6 bg-white/20" />
        <span className="font-mono text-[8px] tracking-[0.22em] text-white/40">
          {pad(images.length)}
        </span>
      </div>
    </div>
  );
}

/* ----------------------------- main section -------------------------- */
export default function ProjectGallery({
  eyebrow = 'GALLERY',
  title = 'A closer\nlook.',
  description,
  categories = [],
  progress = [],
}: GalleryData) {
  const [ti, setTi] = useState(0); // tab
  const [mi, setMi] = useState(0); // month (site progress only)
  const [ii, setIi] = useState(0); // image
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(false);

  const thumbRef = useRef<HTMLDivElement>(null);
  const thumbItems = useRef<(HTMLButtonElement | null)[]>([]);

  /* tabs = categories + one "Actual Site Images" tab when progress exists */
  const tabs = useMemo(() => {
    const t = categories.map((c) => ({
      id: c.id,
      label: c.label,
      count: c.images.length,
      isProgress: false,
    }));
    if (progress.length) {
      t.push({
        id: 'progress',
        label: 'Actual Site Images',
        count: progress.reduce((n, m) => n + m.images.length, 0),
        isProgress: true,
      });
    }
    return t;
  }, [categories, progress]);

  const tab = tabs[ti];

  const images = useMemo<GalleryImage[]>(() => {
    if (!tab) return [];
    if (tab.isProgress) return progress[mi]?.images ?? [];
    return categories[ti]?.images ?? [];
  }, [tab, categories, progress, ti, mi]);

  const n = images.length;
  const current = images[ii] ? norm(images[ii]) : null;
  const curSrc = current?.src ?? '';

  /* previous image stays underneath while the new one wipes in */
  const [under, setUnder] = useState(curSrc);
  useEffect(() => {
    const t = setTimeout(() => setUnder(curSrc), 1100);
    return () => clearTimeout(t);
  }, [curSrc]);

  /* auto-advance */
  useEffect(() => {
    if (!playing || paused || open || n < 2) return;
    const id = setInterval(() => setIi((i) => (i + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, paused, open, n, ti, mi, ii]);

  /* progress line restarts on every slide */
  useEffect(() => {
    setRun(false);
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setRun(true)));
    return () => cancelAnimationFrame(id);
  }, [ti, mi, ii, paused, playing]);

  /* keep the active thumbnail centred */
  useEffect(() => {
    const box = thumbRef.current;
    const el = thumbItems.current[ii];
    if (!box || !el) return;
    box.scrollTo({
      left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2,
      behavior: 'smooth',
    });
  }, [ii, ti, mi]);

  const selectTab = (i: number) => {
    setTi(i);
    setMi(0);
    setIi(0);
  };
  const selectMonth = (i: number) => {
    setMi(i);
    setIi(0);
  };
  const step = (d: number) => n && setIi((i) => (i + d + n) % n);

  if (!tab || !current) return null;

  const month = tab.isProgress ? progress[mi] : null;
  const stageLabel = month ? `${tab.label} · ${month.label}` : tab.label;
  const barOn = run && playing && !paused && n > 1;

  return (
    <section
      id="gallery"
      aria-label="Gallery"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (open) return;
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      className="relative overflow-hidden bg-[#ffffff] py-16 text-brand-navy outline-none sm:py-24"
    >
      {/* backdrop arcs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 top-1/3 h-[620px] w-[620px] rounded-full border border-brand-gold/20" />
        <div className="absolute -left-24 top-[38%] h-[380px] w-[380px] rounded-full border border-brand-navy/[0.06]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* header */}
        <div className="grid gap-6 lg:grid-cols-[1fr_0.6fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-9 bg-brand-gold" />
              <p className="font-mono text-[8px] tracking-[0.3em] text-brand-gold">{eyebrow}</p>
            </div>
            <h2 className="max-w-[650px] whitespace-pre-line text-4xl font-normal leading-[0.98] tracking-[-0.025em] sm:text-5xl lg:text-[62px]">
              {title}
            </h2>
          </div>

          {description && (
            <div className="lg:max-w-[330px] lg:justify-self-end">
              <div className="mb-3 h-px w-10 bg-brand-gold" />
              <p className="text-xs leading-[1.7] text-text-secondary">{description}</p>
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,330px)_1fr] lg:gap-14">
          {/* ------------------------ index ------------------------ */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 hidden font-mono text-[8px] tracking-[0.3em] text-brand-navy/40 lg:block">
              INDEX
            </p>

            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:block lg:gap-0 lg:overflow-visible lg:pb-0"
            >
              {tabs.map((t, i) => {
                const active = i === ti;

                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectTab(i)}
                    className="group flex shrink-0 items-baseline gap-3 py-2 text-left lg:w-full lg:gap-4 lg:border-b lg:border-brand-navy/10 lg:py-4"
                  >
                    <span
                      className={`font-mono text-[8px] tracking-[0.15em] ${
                        active ? 'text-brand-gold' : 'text-brand-navy/25'
                      }`}
                    >
                      {pad(i + 1)}
                    </span>

                    <span
                      className={`hidden h-px bg-brand-gold transition-all duration-500 lg:block ${
                        active ? 'w-8' : 'w-0'
                      }`}
                    />

                    <span
                      className={`whitespace-nowrap text-2xl leading-none tracking-[-0.01em] transition-all duration-500 sm:text-3xl lg:whitespace-normal lg:text-[34px] ${
                        active
                          ? 'text-brand-navy'
                          : 'text-brand-navy/25 group-hover:text-brand-navy/60 lg:group-hover:translate-x-1.5'
                      }`}
                    >
                      {t.label}
                    </span>

                    <span
                      className={`font-mono text-[8px] lg:ml-auto ${
                        active ? 'text-brand-gold' : 'text-brand-navy/25'
                      }`}
                    >
                      {pad(t.count)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* month timeline */}
            {tab.isProgress && (
              <div className="mt-6">
                <p className="mb-3 font-mono text-[8px] tracking-[0.3em] text-brand-navy/40">
                  SITE PROGRESS · BY MONTH
                </p>

                <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:max-h-[300px] lg:flex-col lg:gap-0 lg:overflow-y-auto lg:border-l lg:border-brand-navy/15 lg:pb-0 lg:pl-5">
                  {progress.map((m, i) => {
                    const year = m.label.split(' ').pop();
                    const firstOfYear = year !== progress[i - 1]?.label.split(' ').pop();
                    const active = i === mi;

                    return (
                      <div key={m.id} className="flex shrink-0 items-center gap-2 lg:block">
                        {firstOfYear && (
                          <p className="mb-1 mt-3 hidden font-mono text-[8px] tracking-[0.3em] text-brand-gold first:mt-0 lg:block">
                            {year}
                          </p>
                        )}

                        <button
                          onClick={() => selectMonth(i)}
                          aria-current={active}
                          className={`relative flex items-center gap-3 whitespace-nowrap border px-3 py-1.5 text-xs transition-colors lg:w-full lg:border-0 lg:px-0 lg:py-1.5 ${
                            active
                              ? 'border-brand-gold bg-brand-gold text-brand-navy lg:bg-transparent lg:text-brand-navy'
                              : 'border-brand-navy/15 text-brand-navy/55 hover:border-brand-gold/60 hover:text-brand-navy lg:text-brand-navy/45'
                          }`}
                        >
                          <span
                            aria-hidden
                            className={`absolute -left-[24px] hidden h-[7px] w-[7px] rounded-full transition-all lg:block ${
                              active
                                ? 'scale-125 bg-brand-gold'
                                : 'bg-brand-navy/20'
                            }`}
                          />
                          <span className="lg:hidden">{m.label}</span>
                          <span className="hidden lg:inline">
                            {m.label.replace(year ?? '', '').trim()}
                          </span>
                          <span className="font-mono text-[8px] opacity-60 lg:ml-auto">
                            {pad(m.images.length)}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>

          {/* ------------------------ stage ------------------------ */}
          <div className="min-w-0">
            <div className="relative">
              {/* offset gold arch outline */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-2.5 translate-x-2.5 translate-y-2.5 border border-brand-gold/60 sm:-inset-3 sm:translate-x-3 sm:translate-y-3"
                style={{ borderRadius: '50% 50% 0 0 / 30% 30% 0 0' }}
              />

              <button
                onClick={() => setOpen(true)}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                aria-label="Open image full screen"
                className="group relative block aspect-[5/4] w-full cursor-zoom-in overflow-hidden bg-brand-navy"
                style={{ borderRadius: '50% 50% 0 0 / 30% 30% 0 0' }}
              >
                {/* previous image underneath */}
                {under && under !== curSrc && (
                  <Image
                    src={under}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-cover"
                  />
                )}

                <Reveal
                  key={curSrc}
                  src={curSrc}
                  alt={current.title ?? stageLabel}
                  priority={ii === 0}
                />

                {/* readability gradient */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-navy/80 via-brand-navy/25 to-transparent"
                />

                {/* counter */}
                <span className="absolute left-1/2 top-[10%] -translate-x-1/2 bg-brand-navy/70 px-3 py-1.5 font-mono text-[8px] tracking-[0.25em] text-white backdrop-blur-sm">
                  {pad(ii + 1)} <span className="text-brand-gold">/</span> {pad(n)}
                </span>

                {/* caption */}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 text-left sm:p-7">
                  <span className="min-w-0">
                    <span className="block font-mono text-[8px] tracking-[0.3em] text-brand-gold">
                      {stageLabel.toUpperCase()}
                    </span>
                    {current.title && (
                      <span className="mt-1.5 block truncate text-2xl leading-none text-white sm:text-4xl">
                        {current.title}
                      </span>
                    )}
                  </span>

                  <span className="flex shrink-0 items-center gap-2 bg-white px-3 py-2.5 font-mono text-[7px] tracking-[0.18em] text-brand-navy transition-colors group-hover:bg-brand-gold">
                    <Expand />
                    <span className="hidden sm:inline">VIEW</span>
                  </span>
                </span>
              </button>
            </div>

            {/* controls */}
            <div className="mt-8 flex items-center gap-3 sm:gap-4">
              <button
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-navy/20 transition-all hover:border-brand-gold hover:bg-brand-gold"
              >
                <Arrow dir="l" />
              </button>
              <button
                onClick={() => step(1)}
                aria-label="Next image"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-navy/20 transition-all hover:border-brand-gold hover:bg-brand-gold"
              >
                <Arrow dir="r" />
              </button>

              <div className="relative h-px flex-1 bg-brand-navy/15">
                <span
                  className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-brand-gold"
                  style={{
                    width: barOn ? '100%' : '0%',
                    transition: barOn ? `width ${AUTOPLAY_MS}ms linear` : 'none',
                  }}
                />
              </div>

              <button
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-navy/20 transition-all hover:border-brand-gold hover:bg-brand-gold"
              >
                <PlayPause playing={playing} />
              </button>
            </div>

            {/* arch thumbnails */}
            <div
              ref={thumbRef}
              className="mt-5 flex gap-3 overflow-x-auto px-1 pb-3 pt-2 [scrollbar-width:thin]"
            >
              {images.map((g, i) => {
                const it = norm(g);
                const active = i === ii;

                return (
                  <button
                    key={`${it.src}-${i}`}
                    ref={(el) => {
                      thumbItems.current[i] = el;
                    }}
                    onClick={() => setIi(i)}
                    aria-label={`Show image ${i + 1}${it.title ? `: ${it.title}` : ''}`}
                    aria-current={active}
                    style={{ borderRadius: '999px 999px 0 0' }}
                    className={`relative h-[76px] w-[60px] shrink-0 overflow-hidden transition-all duration-500 ${
                      active
                        ? 'opacity-100 ring-2 ring-brand-gold ring-offset-2 ring-offset-[#faf9f6]'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <Image src={it.src} alt="" fill sizes="60px" className="object-cover" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {open && (
        <Lightbox
          images={images}
          index={ii}
          setIndex={setIi}
          label={stageLabel}
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  );
}
