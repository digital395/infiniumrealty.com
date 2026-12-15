'use client';

import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';

const VIDEO_ID = 'n-E18wJGFNE';
const THUMBNAIL = '/images/home/video/thumbnail.jpg';
const EMBED_URL =
  `https://www.youtube-nocookie.com/embed/${VIDEO_ID}` +
  `?autoplay=1&mute=0&loop=1&playlist=${VIDEO_ID}&controls=1&rel=0&playsinline=1`;

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;

/* Hoisted so framer never receives new object identities on re-render */
const VIEWPORT_30 = { once: true, amount: 0.3 } as const;
const VIEWPORT_ONCE = { once: true } as const;
const SPRING = { stiffness: 150, damping: 18, mass: 0.4 } as const;
const SCROLL_OFFSET = ['start end', 'end start'] as ['start end', 'end start'];
const THUMB_EXIT = { opacity: 0, scale: 1.04 } as const;
const THUMB_TRANSITION = { duration: 0.5, ease } as const;
const VIDEO_FADE = { duration: 0.7, ease } as const;
const CORNER_TRANSITION = { duration: 0.8, delay: 0.6, ease } as const;

/*
 * Looping effects run as CSS animations on the compositor (no JavaScript per
 * frame) and are paused while the section is off screen or the video plays.
 * The in-view flag is written straight to the DOM, so scrolling never
 * triggers a React re-render.
 */
const VIDEO_CSS = `
@keyframes vs-shine{from{background-position:120% 50%}to{background-position:-120% 50%}}
@keyframes vs-spin{to{transform:rotate(360deg)}}
@keyframes vs-pulse{from{transform:scale(1);opacity:.6}to{transform:scale(1.9);opacity:0}}
@keyframes vs-ping{75%,100%{transform:scale(2);opacity:0}}
@keyframes vs-sweep{0%{transform:translateX(0)}75%,100%{transform:translateX(800%)}}
@keyframes vs-blob-a{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(60px,30px,0)}}
@keyframes vs-blob-b{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-60px,-30px,0)}}
.vs-shine{animation:vs-shine 7s linear infinite}
.vs-spin{animation:vs-spin 22s linear infinite}
.vs-pulse{animation:vs-pulse 2.8s ease-out var(--d,0s) infinite}
.vs-ping{animation:vs-ping 1s cubic-bezier(0,0,.2,1) infinite}
.vs-sweep{animation:vs-sweep 8s ease-in-out infinite}
.vs-blob-a{animation:vs-blob-a 14s ease-in-out infinite}
.vs-blob-b{animation:vs-blob-b 16s ease-in-out infinite}
.vs-blob-a,.vs-blob-b,.vs-sweep,.vs-spin{will-change:transform}
.vs-root[data-inview="false"] .vs-anim,
.vs-root[data-playing="true"] .vs-play-anim{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.vs-anim{animation:none!important}}
`;

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

const SHINE_STYLE = {
  ...clip,
  backgroundImage:
    'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
  backgroundSize: '280% 100%',
  backgroundRepeat: 'no-repeat',
} as const;

const TEXT_SHADOW = {
  textShadow: '0 1px 0 rgba(255,255,255,0.15), 0 10px 20px rgba(11,31,58,0.22)',
} as const;

/* -------------------------------------------
   Variants
-------------------------------------------- */

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};

const lineVariants: Variants = {
  hidden: { y: '110%', opacity: 0, filter: 'blur(12px)' },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: expoOut },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

/* -------------------------------------------
   Pieces (memoized: they never re-render on scroll)
-------------------------------------------- */

/** Navy heading text with a gold shine that sweeps across it */
const GlassText = memo(function GlassText({ children }: { children: ReactNode }) {
  return (
    <span className="relative isolate inline-block">
      <span className="relative inline-block text-[#0B1F3A]" style={TEXT_SHADOW}>
        {children}
      </span>
      <span
        aria-hidden
        className="vs-anim vs-shine pointer-events-none absolute inset-0 inline-block"
        style={SHINE_STYLE}
      >
        {children}
      </span>
    </span>
  );
});

const CORNER_POS = {
  tl: '-top-3 -left-3 border-t border-l sm:-top-4 sm:-left-4 min-[120rem]:-top-5 min-[120rem]:-left-5 min-[160rem]:-top-7 min-[160rem]:-left-7',
  tr: '-top-3 -right-3 border-t border-r sm:-top-4 sm:-right-4 min-[120rem]:-top-5 min-[120rem]:-right-5 min-[160rem]:-top-7 min-[160rem]:-right-7',
  bl: '-bottom-3 -left-3 border-b border-l sm:-bottom-4 sm:-left-4 min-[120rem]:-bottom-5 min-[120rem]:-left-5 min-[160rem]:-bottom-7 min-[160rem]:-left-7',
  br: '-right-3 -bottom-3 border-r border-b sm:-right-4 sm:-bottom-4 min-[120rem]:-right-5 min-[120rem]:-bottom-5 min-[160rem]:-right-7 min-[160rem]:-bottom-7',
} as const;

const Corner = memo(function Corner({ pos }: { pos: keyof typeof CORNER_POS }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute h-6 w-6 border-[#e6c48f] sm:h-9 sm:w-9 min-[120rem]:h-12 min-[120rem]:w-12 min-[160rem]:h-16 min-[160rem]:w-16 ${CORNER_POS[pos]}`}
    />
  );
});

const PlayButton = memo(function PlayButton() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center sm:h-44 sm:w-44 min-[120rem]:h-56 min-[120rem]:w-56 min-[160rem]:h-72 min-[160rem]:w-72">
      {/* pulse rings: tablet and desktop only */}
      {[0, 1.4].map((delay) => (
        <span
          key={delay}
          aria-hidden
          className="vs-anim vs-play-anim vs-pulse absolute inset-[22%] hidden rounded-full border border-white/50 sm:block"
          style={{ '--d': `${delay}s` } as React.CSSProperties}
        />
      ))}

      {/* rotating text: desktop only */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden
        className="vs-anim vs-play-anim vs-spin absolute inset-0 hidden h-full w-full sm:block"
      >
        <defs>
          <path id="play-ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text
          fill="rgba(255,255,255,0.92)"
          fontSize="12.5"
          letterSpacing="5.2"
          style={{ textTransform: 'uppercase', fontWeight: 500 }}
        >
          <textPath href="#play-ring">Watch the film • Watch the film •</textPath>
        </text>
      </svg>

      {/* play disc */}
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-8px_18px_rgba(255,255,255,0.08),0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-[transform,background-color,color] duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-[#27344b] sm:h-20 sm:w-20 min-[120rem]:h-24 min-[120rem]:w-24 min-[160rem]:h-32 min-[160rem]:w-32">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="ml-1 h-7 w-7 sm:h-8 sm:w-8 min-[120rem]:h-10 min-[120rem]:w-10 min-[160rem]:h-14 min-[160rem]:w-14"
          aria-hidden
        >
          <path d="M8 5.5v13l10-6.5-10-6.5Z" />
        </svg>
      </span>
    </div>
  );
});

const PlayChip = memo(function PlayChip() {
  return (
    <div className="absolute right-7 bottom-7 min-[120rem]:right-10 min-[120rem]:bottom-10 min-[160rem]:right-14 min-[160rem]:bottom-14">
      <div className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-medium tracking-[0.16em] text-white uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:text-[11px] min-[120rem]:gap-3 min-[120rem]:px-6 min-[120rem]:py-3 min-[120rem]:text-[14px] min-[160rem]:px-8 min-[160rem]:py-4 min-[160rem]:text-[18px]">
        <span className="relative flex h-2 w-2 min-[120rem]:h-2.5 min-[120rem]:w-2.5 min-[160rem]:h-3 min-[160rem]:w-3">
          <span className="vs-anim vs-play-anim vs-ping absolute inline-flex h-full w-full rounded-full bg-[#e6c48f] opacity-70" />
          <span className="relative inline-flex h-full w-full rounded-full bg-[#e6c48f]" />
        </span>
        Play
      </div>
    </div>
  );
});

/* -------------------------------------------
   Section
-------------------------------------------- */

function VideoInner() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [warm, setWarm] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  const rootRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  // Pause every looping animation while the section is off screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.inview = entry.isIntersecting ? 'true' : 'false';
      },
      { rootMargin: '150px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // One scroll tracker drives the frame and the thumbnail (0.5 = frame centred)
  const { scrollYProgress } = useScroll({ target: frameRef, offset: SCROLL_OFFSET });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.5], [56, 20]);
  const thumbY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  // magnetic play button
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, SPRING);
  const sy = useSpring(my, SPRING);

  return (
    <section
      ref={rootRef}
      data-inview="false"
      data-playing={isPlaying}
      className="vs-root relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28 min-[120rem]:px-16 min-[120rem]:py-36 min-[160rem]:px-24 min-[160rem]:py-48"
    >
      <style>{VIDEO_CSS}</style>
      {warm && <link rel="preconnect" href="https://www.youtube-nocookie.com" />}

      {/* ambient light */}
      <div
        aria-hidden
        className="vs-anim vs-blob-a pointer-events-none absolute top-10 -left-40 h-105 w-105 rounded-full bg-[#bb8753]/[0.07] blur-[110px] min-[120rem]:h-160 min-[120rem]:w-160 min-[160rem]:h-205 min-[160rem]:w-205"
      />
      <div
        aria-hidden
        className="vs-anim vs-blob-b h-105420px] pointer-events-none absolute top-1/2 -right-40 rounded-full bg-[#27344b]/6 blur-[120px] min-[120rem]:h-160 min-[120rem]:w-160 min-[160rem]:h-205 min-[160rem]:w-205"
      />

      <div className="relative mx-auto max-w-360 2xl:max-w-[1560px] min-[120rem]:max-w-[1800px] min-[160rem]:max-w-[2300px]">
        {/* =====================  HEADING  ===================== */}
        <m.div
          variants={headingVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_30}
          className="relative z-20 mx-auto mb-10 max-w-300 text-center sm:mb-14 lg:mb-16 min-[120rem]:mb-20 min-[120rem]:max-w-350 min-[160rem]:mb-28 min-[160rem]:max-w-[1800px]"
        >
          <m.div
            variants={fadeUp}
            className="mb-6 flex items-center justify-center gap-4 min-[120rem]:mb-8 min-[120rem]:gap-5 min-[160rem]:mb-10 min-[160rem]:gap-7"
          >
            <span className="h-px w-8 bg-[#bb8753] shadow-[0_0_10px_rgba(187,135,83,0.5)] sm:w-12 min-[120rem]:w-16 min-[160rem]:w-24" />
            <span className="text-[11px] font-medium tracking-[0.26em] text-[#bb8753] uppercase sm:text-[12px] 2xl:text-[13px] min-[120rem]:text-[15px] min-[160rem]:text-[19px]">
              Discover Infinium
            </span>
            <span className="h-px w-8 bg-[#bb8753] shadow-[0_0_10px_rgba(187,135,83,0.5)] sm:w-12 min-[120rem]:w-16 min-[160rem]:w-24" />
          </m.div>

          {/* One line from sm up; wraps on phones so it can never be cut off */}
          <h2 className="font-primary text-[22px] leading-[1.1] font-normal tracking-[-0.03em] text-balance sm:text-[28px] sm:leading-none sm:whitespace-nowrap md:text-[36px] lg:text-[46px] xl:text-[56px] 2xl:text-[62px] min-[120rem]:text-[72px] min-[160rem]:text-[92px]">
            <m.span variants={lineVariants} className="inline-block">
              <GlassText>
                Experience the <span className="italic">Infinium</span> Difference
              </GlassText>
            </m.span>
          </h2>
        </m.div>

        {/* =====================  VIDEO FRAME  ===================== */}
        <div
          ref={frameRef}
          className="relative mx-auto w-full max-w-7xl 2xl:max-w-350 min-[120rem]:max-w-[1560px] min-[160rem]:max-w-[1960px]"
        >
          {/* glow under the frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[8%] -bottom-8 h-24 rounded-full bg-[#27344b]/30 blur-3xl"
          />

          <m.div
            style={reduceMotion ? undefined : { scale, borderRadius: radius }}
            className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_8px_24px_-14px_rgba(10,20,50,0.22)] ring-1 ring-black/10 will-change-transform sm:rounded-[20px] sm:shadow-[0_18px_45px_-22px_rgba(10,20,50,0.28)]"
          >
            <AnimatePresence mode="wait">
              {!isPlaying ? (
                <m.button
                  key="thumbnail"
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  onPointerEnter={() => setWarm(true)}
                  aria-label="Play video"
                  exit={THUMB_EXIT}
                  transition={THUMB_TRANSITION}
                  onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    mx.set((e.clientX - (r.left + r.width / 2)) * 0.12);
                    my.set((e.clientY - (r.top + r.height / 2)) * 0.12);
                  }}
                  onMouseLeave={() => {
                    mx.set(0);
                    my.set(0);
                  }}
                  className="group absolute inset-0 h-full w-full cursor-pointer"
                >
                  {/* parallax thumbnail */}
                  <m.div
                    style={reduceMotion ? undefined : { y: thumbY }}
                    className="absolute inset-[-8%] will-change-transform"
                  >
                    <Image
                      src={THUMBNAIL}
                      alt="Infinium Realty video thumbnail"
                      fill
                      sizes="(min-width: 1920px) 1900px, (min-width: 1280px) 1500px, 120vw"
                      className="object-cover transition-transform duration-1400 ease-out group-hover:scale-[1.04]"
                    />
                  </m.div>

                  {/* tint + vignette */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-black/30 transition-opacity duration-500 group-hover:opacity-80" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.45)_100%)]" />

                  {/* moving glass reflection */}
                  <span
                    aria-hidden
                    className="vs-anim vs-play-anim vs-sweep pointer-events-none absolute inset-y-0 left-[-30%] w-[20%] skew-x-[-18deg] bg-linear-to-r from-transparent via-white/[0.14] to-transparent blur-lg"
                  />

                  {/* play button */}
                  <m.span
                    style={{ x: sx, y: sy }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <PlayButton />
                  </m.span>

                  {/* Desktop-only label */}
                  <div className="hidden sm:block">
                    <PlayChip />
                  </div>
                </m.button>
              ) : (
                <m.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={VIDEO_FADE}
                  className="absolute inset-0"
                >
                  <iframe
                    src={EMBED_URL}
                    title="Infinium Realty Video"
                    className="absolute inset-0 h-full w-full"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </m.div>
              )}
            </AnimatePresence>
          </m.div>

          {/* gold corner brackets (sit just outside the frame) */}
          <m.div
            aria-hidden
            initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={CORNER_TRANSITION}
            className="pointer-events-none absolute inset-0 z-20"
          >
            <Corner pos="tl" />
            <Corner pos="tr" />
            <Corner pos="bl" />
            <Corner pos="br" />
          </m.div>
        </div>
      </div>
    </section>
  );
}

export default function VideoSection() {
  return (
    <LazyMotion features={domAnimation}>
      <VideoInner />
    </LazyMotion>
  );
}
