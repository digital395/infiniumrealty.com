'use client';

/* components/section/project/details/gallery.tsx
   "Step through": the next photo waits inside an arched doorway and opens
   into the full view. Site photos become a then/now slider, with months
   browsed through a photo diary beside the view. */

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { GalleryData, GalleryImage } from '@/data/project';

const AUTOPLAY_MS = 5500;
const norm = (g: GalleryImage) => (typeof g === 'string' ? { src: g, title: undefined } : g);
const time = (label: string) => Date.parse(`1 ${label}`) || 0;
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold';
const round = `h-11 min-w-11 rounded-full border border-brand-navy/20 px-4 text-sm transition-colors hover:bg-brand-gold hover:text-brand-navy ${focus}`;

const iconBtn = `${round} flex w-11 shrink-0 items-center justify-center !px-0`;

function Icon({ d }: { d: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  );
}

function Photo({ src, alt, contain }: { src: string; alt: string; contain?: boolean }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1280px) 1240px, 100vw"
      className={contain ? 'object-contain' : 'object-cover'}
      draggable={false}
    />
  );
}

export default function ProjectGallery({
  title = 'A closer look.',
  description,
  categories = [],
  progress = [],
}: GalleryData) {
  const months = useMemo(
    () => [...progress].sort((a, b) => time(a.label) - time(b.label)),
    [progress],
  );
  const tabs = [
    ...categories.map((c) => ({ id: c.id, label: c.label })),
    ...(months.length ? [{ id: 'progress', label: 'Actual Site Images' }] : []),
  ];

  const [ti, setTi] = useState(0);
  const [mi, setMi] = useState(0);
  const [view, setView] = useState({ i: 0, prev: -1 });
  const [split, setSplit] = useState(50);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const startX = useRef<number | null>(null);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const outside = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [menu]);

  const isSite = ti >= categories.length;
  const images: GalleryImage[] = (isSite ? months[mi]?.images : categories[ti]?.images) ?? [];
  const n = images.length;
  const i = Math.min(view.i, Math.max(n - 1, 0));

  const go = (to: number) => n && setView({ i: (to + n) % n, prev: i });
  const reset = () => {
    setView({ i: 0, prev: -1 });
    setSplit(50);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!n) return null;

  const cur = norm(images[i]);
  const next = norm(images[(i + 1) % n]);
  const latest = months[months.length - 1];
  const compare = isSite && mi < months.length - 1 && latest.images.length > 0;
  const now = compare ? norm(latest.images[Math.min(i, latest.images.length - 1)]) : null;
  const name = cur.title ?? (isSite ? months[mi].label : tabs[ti].label);

  return (
    <>
      <section
        id="gallery"
        aria-label="Gallery"
        className="text-brand-navy bg-white py-16 sm:py-24"
      >
        <style>{`
          @keyframes step-through {
            from { clip-path: inset(var(--dt) 4% 0 var(--dl) round 999px 999px 0 0); }
            to { clip-path: inset(0 0 0 0 round 0 0 0 0); }
          }
          @keyframes play-line { from { transform: scaleX(0); } to { transform: scaleX(1); } }
          .step-through { animation: step-through 1s cubic-bezier(.7,0,.2,1) both; }
          @media (prefers-reduced-motion: reduce) { .step-through { animation: none; } }
        `}</style>

        <div className="mx-auto max-w-310 px-4 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-5xl leading-[0.95] whitespace-pre-line sm:text-7xl">{title}</h2>
            {description && (
              <p className="text-brand-navy/65 max-w-sm text-sm leading-relaxed">{description}</p>
            )}
          </header>

          <nav
            aria-label="Gallery categories"
            className="border-brand-navy/15 mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b"
          >
            {tabs.map((t, k) => (
              <button
                key={t.id}
                aria-pressed={k === ti}
                onClick={() => {
                  setTi(k);
                  setMi(0);
                  reset();
                }}
                className={`-mb-px shrink-0 border-b-2 pb-3 text-2xl transition-colors sm:text-3xl ${focus} ${
                  k === ti
                    ? 'border-brand-gold text-brand-navy'
                    : 'text-brand-navy/45 hover:text-brand-navy/75 border-transparent'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>

          <div className={`mt-6 grid gap-4 ${isSite ? 'lg:grid-cols-[minmax(0,1fr)_260px]' : ''}`}>
            {/* stage */}
            <div
              className="relative order-2 aspect-4/5 touch-pan-y overflow-hidden select-none [--dl:62%] [--dt:62%] sm:aspect-video sm:[--dl:78%] sm:[--dt:46%] lg:order-1"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onPointerDown={(e) => (startX.current = e.clientX)}
              onPointerUp={(e) => {
                const d = e.clientX - (startX.current ?? e.clientX);
                if (!isSite && Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
              }}
            >
              {!isSite && view.prev >= 0 && images[view.prev] && (
                <Photo src={norm(images[view.prev]).src} alt="" />
              )}
              <div
                key={`${ti}-${mi}-${i}`}
                className={`absolute inset-0 ${!isSite && view.prev >= 0 ? 'step-through' : ''}`}
              >
                <Photo src={cur.src} alt={name} />
              </div>

              {now && (
                <>
                  <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
                    <Photo src={now.src} alt={`Latest: ${latest.label}`} />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={split}
                    onChange={(e) => setSplit(Number(e.target.value))}
                    aria-label={`Compare ${months[mi].label} with ${latest.label}`}
                    className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
                  />
                  <div
                    aria-hidden
                    className="bg-brand-gold pointer-events-none absolute inset-y-0 w-0.5 peer-focus-visible:w-1.5"
                    style={{ left: `${split}%` }}
                  >
                    <span className="bg-brand-gold text-brand-navy absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full">
                      ‹ ›
                    </span>
                  </div>
                  <span className="bg-brand-navy/80 pointer-events-none absolute top-3 left-3 px-3 py-1.5 text-sm text-white">
                    {months[mi].label}
                  </span>
                  <span className="bg-brand-gold text-brand-navy pointer-events-none absolute top-3 right-3 px-3 py-1.5 text-sm">
                    {latest.label}
                  </span>
                </>
              )}

              <div className="from-brand-navy/85 pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t to-transparent" />
              <p className="pointer-events-none absolute bottom-4 left-4 max-w-[55%] text-2xl leading-tight text-white sm:bottom-7 sm:left-7 sm:text-4xl">
                {name}
              </p>

              {/* the doorway: position must match the keyframe above */}
              {!isSite && n > 1 && (
                <button
                  onClick={() => go(i + 1)}
                  aria-label={`Next image${next.title ? `: ${next.title}` : ''}`}
                  className={`group border-brand-gold absolute top-(--dt) right-[4%] bottom-0 left-(--dl) overflow-hidden rounded-t-full border-2 border-b-0 ${focus}`}
                >
                  <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                    <Photo src={next.src} alt="" />
                  </span>
                  <span className="bg-brand-gold text-brand-navy absolute inset-x-0 bottom-0 py-2 text-sm">
                    Step in
                  </span>
                </button>
              )}
            </div>

            {/* site diary: jump to any month, see it beside its neighbours */}
            {isSite && (
              <aside className="order-1 flex min-h-0 flex-col gap-3 lg:order-2">
                <div
                  ref={menuRef}
                  className="relative z-20"
                  onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}
                >
                  <button
                    onClick={() => setMenu((v) => !v)}
                    aria-expanded={menu}
                    className={`flex w-full items-center justify-between rounded-xl border bg-white px-4 py-2 text-left transition ${focus} ${
                      menu
                        ? 'border-brand-gold shadow-md'
                        : 'border-brand-navy/15 hover:border-brand-gold'
                    }`}
                  >
                    <span>
                      <span className="text-brand-navy/55 block text-xs">Construction month</span>
                      <span className="block text-lg font-semibold">{months[mi].label}</span>
                    </span>
                    <span
                      className={`bg-brand-gold/20 flex h-8 w-8 items-center justify-center rounded-full transition-transform ${menu ? 'rotate-180' : ''}`}
                    >
                      <Icon d="M6 9l6 6 6-6" />
                    </span>
                  </button>

                  {menu && (
                    <div className="border-brand-navy/10 absolute inset-x-0 top-full mt-2 max-h-80 overflow-y-auto rounded-xl border bg-white px-3 pb-3 shadow-2xl">
                      {[...new Set(months.map((m) => m.label.split(' ').pop()))]
                        .reverse()
                        .map((y) => (
                          <div key={y}>
                            <p className="sticky top-0 bg-white pt-3 pb-1 text-sm font-semibold">
                              {y}
                            </p>
                            <div className="grid grid-cols-3 gap-1">
                              {months.map((m, k) =>
                                m.label.split(' ').pop() !== y ? null : (
                                  <button
                                    key={m.id}
                                    aria-label={m.label}
                                    aria-pressed={k === mi}
                                    onClick={() => {
                                      setMi(k);
                                      reset();
                                      setMenu(false);
                                    }}
                                    className={`rounded-lg py-2 text-sm transition-colors ${focus} ${k === mi ? 'bg-brand-gold font-semibold' : 'hover:bg-brand-gold/20'}`}
                                  >
                                    {m.label.slice(0, 3)}
                                  </button>
                                ),
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                <div className="flex min-h-0 flex-1 gap-2 lg:flex-col-reverse">
                  {months.map((m, k) => {
                    const start = Math.max(0, Math.min(mi - 1, months.length - 3));
                    if (k < start || k > start + 2) return null;
                    const active = k === mi;
                    return (
                      <button
                        key={m.id}
                        aria-pressed={active}
                        onClick={() => {
                          setMi(k);
                          reset();
                        }}
                        className={`group bg-brand-navy/10 relative h-28 min-w-0 flex-1 overflow-hidden rounded-lg text-left text-white lg:h-auto ${focus} ${
                          active ? 'ring-brand-gold ring-2 ring-inset' : ''
                        }`}
                      >
                        {m.images[0] && (
                          <Image
                            src={norm(m.images[0]).src}
                            alt=""
                            fill
                            sizes="260px"
                            className={`object-cover transition duration-500 group-hover:scale-105 ${active ? '' : 'opacity-70 group-hover:opacity-100'}`}
                          />
                        )}
                        {k === months.length - 1 && (
                          <span className="text-brand-navy absolute top-2 right-2 rounded bg-white px-2 py-0.5 text-xs">
                            Latest
                          </span>
                        )}
                        <span
                          className={`absolute inset-x-0 bottom-0 px-2 py-1.5 text-xs leading-tight sm:text-sm ${active ? 'bg-brand-gold text-brand-navy font-semibold' : 'bg-brand-navy/85'}`}
                        >
                          {m.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <button
                    className={`flex-1 disabled:opacity-35 ${round}`}
                    disabled={mi <= 0}
                    onClick={() => {
                      setMi(mi - 1);
                      reset();
                    }}
                  >
                    Earlier
                  </button>
                  <button
                    className={`flex-1 disabled:opacity-35 ${round}`}
                    disabled={mi >= months.length - 1}
                    onClick={() => {
                      setMi(mi + 1);
                      reset();
                    }}
                  >
                    Later
                  </button>
                </div>
              </aside>
            )}
          </div>

          {/* controls */}
          <div className="mt-5 flex items-center gap-3">
            <button className={iconBtn} onClick={() => go(i - 1)} aria-label="Previous image">
              <Icon d="M15 5l-7 7 7 7" />
            </button>
            <button className={iconBtn} onClick={() => go(i + 1)} aria-label="Next image">
              <Icon d="M9 5l7 7-7 7" />
            </button>
            <div className="flex flex-1 gap-1">
              {images.map((g, k) => (
                <button
                  key={`${norm(g).src}-${k}`}
                  onClick={() => go(k)}
                  aria-label={`Show image ${k + 1}`}
                  aria-current={k === i}
                  className={`flex-1 py-3 ${focus}`}
                >
                  <span
                    className={`block h-1 overflow-hidden rounded-full ${k === i ? 'bg-brand-gold/30' : 'bg-brand-navy/15'}`}
                  >
                    {k <= i && (
                      <span
                        key={`${ti}-${i}`}
                        className="bg-brand-gold block h-full origin-left"
                        style={
                          k === i && !isSite && n > 1
                            ? {
                                animation: `play-line ${AUTOPLAY_MS}ms linear both`,
                                animationPlayState:
                                  playing && !hover && !open ? 'running' : 'paused',
                              }
                            : undefined
                        }
                        onAnimationEnd={() => go(i + 1)}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            {!isSite && n > 1 && (
              <button
                className={iconBtn}
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                title={playing ? 'Pause' : 'Play'}
              >
                <Icon d={playing ? 'M9 5v14M15 5v14' : 'M8 5v14l11-7z'} />
              </button>
            )}
            <button
              className={iconBtn}
              onClick={() => setOpen(true)}
              aria-label="Full screen"
              title="Full screen"
            >
              <Icon d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </button>
          </div>
        </div>
      </section>

      {open && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onClose={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(i + 1);
            if (e.key === 'ArrowLeft') go(i - 1);
          }}
          aria-label={name}
          className="text-brand-navy m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0"
        >
          <div className="flex h-full flex-col gap-3 p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xl">{name}</p>
              <button className={round} onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <div className="relative flex-1">
              <Photo src={cur.src} alt={name} contain />
            </div>
            <div className="flex justify-center gap-3">
              <button className={iconBtn} onClick={() => go(i - 1)} aria-label="Previous image">
                <Icon d="M15 5l-7 7 7 7" />
              </button>
              <button className={iconBtn} onClick={() => go(i + 1)} aria-label="Next image">
                <Icon d="M9 5l7 7-7 7" />
              </button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
