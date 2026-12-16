'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  type Variants,
} from 'framer-motion';

const VIDEO_ID = 'n-E18wJGFNE';

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------
   Glass text (frosted body + moving gold shine)
-------------------------------------------- */

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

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
        className="relative inline-block"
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
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(187,135,83,0.15) 43%, rgba(187,135,83,0.9) 48%, rgba(255,226,170,1) 50%, rgba(187,135,83,0.8) 52%, rgba(187,135,83,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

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
   Gold corner bracket
-------------------------------------------- */

function Corner({ className }: { className: string }) {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.6, ease }}
      className={`pointer-events-none absolute z-20 h-6 w-6 border-[#e6c48f] sm:h-9 sm:w-9 ${className}`}
    />
  );
}

/* -------------------------------------------
   Glass chip
-------------------------------------------- */

function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-medium tracking-[0.16em] text-white uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:text-[11px] ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------
   Play button: glass disc + rotating text ring
-------------------------------------------- */

function PlayButton({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center sm:h-44 sm:w-44">
      {/* pulse rings — desktop/tablet only */}
      {!reduceMotion &&
        [0, 1].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute inset-[22%] hidden rounded-full border border-white/50 sm:block"
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: i * 1.4,
              ease: 'easeOut',
            }}
          />
        ))}

      {/* rotating text — desktop only */}
      <motion.svg
        viewBox="0 0 200 200"
        aria-hidden
        className="absolute inset-0 hidden h-full w-full sm:block"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'linear',
        }}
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
      </motion.svg>

      {/* play disc */}
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-8px_18px_rgba(255,255,255,0.08),0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-[#27344b] sm:h-20 sm:w-20">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
          aria-hidden
        >
          <path d="M8 5.5v13l10-6.5-10-6.5Z" />
        </svg>
      </span>
    </div>
  );
}

/* -------------------------------------------
   Section
-------------------------------------------- */

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  const frameRef = useRef<HTMLDivElement>(null);

  // frame grows and straightens as it scrolls into place
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 20]);

  // thumbnail parallax
  const { scrollYProgress: thumbP } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const thumbY = useTransform(thumbP, [0, 1], ['-7%', '7%']);

  // magnetic play button
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 150, damping: 18, mass: 0.4 });

  const embedUrl =
    `https://www.youtube.com/embed/${VIDEO_ID}` +
    `?autoplay=1&mute=0&loop=1&playlist=${VIDEO_ID}&controls=1&rel=0&playsinline=1`;

  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
      {/* ambient light */}
      <motion.div
        aria-hidden
        className="h-1054w-105nded-full pointer-events-none absolute top-10 -left-40 bg-[#bb8753]/[0.07] blur-[110px]"
        animate={reduceMotion ? undefined : { x: [0, 60, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -right-40 h-105 w-105 rounded-full bg-[#27344b]/6 blur-[120px]"
        animate={reduceMotion ? undefined : { x: [0, -60, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-360">
        {/* =====================  HEADING  ===================== */}
        <motion.div
          variants={headingVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-20 mx-auto mb-10 max-w-300 text-center sm:mb-14 lg:mb-16"
        >
          {/* eyebrow */}
          <motion.div variants={fadeUp} className="mb-6 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-[#bb8753] shadow-[0_0_10px_rgba(187,135,83,0.5)] sm:w-12" />
            <span className="text-[11px] font-medium tracking-[0.26em] text-[#bb8753] uppercase sm:text-[12px]">
              Discover Infinium
            </span>
            <span className="h-px w-8 bg-[#bb8753] shadow-[0_0_10px_rgba(187,135,83,0.5)] sm:w-12" />
          </motion.div>

          {/* big glass heading */}
          <h2 className="font-primary text-[22px] leading-none font-normal tracking-[-0.03em] whitespace-nowrap sm:text-[28px] md:text-[36px] lg:text-[46px] xl:text-[56px]">
            <motion.span variants={lineVariants}>
              <GlassText duration={7}>
                Experience the <span className="italic">Infinium</span> Difference
              </GlassText>
            </motion.span>
          </h2>
        </motion.div>

        {/* =====================  VIDEO FRAME  ===================== */}
        <div ref={frameRef} className="relative mx-auto w-full max-w-7xl">
          {/* glow under the frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[8%] -bottom-8 h-24 rounded-full bg-[#27344b]/30 blur-3xl"
          />
          <motion.div
            style={reduceMotion ? undefined : { scale, borderRadius: radius }}
            className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_8px_24px_-14px_rgba(10,20,50,0.22)] ring-1 ring-black/10 will-change-transform sm:rounded-[20px] sm:shadow-[0_18px_45px_-22px_rgba(10,20,50,0.28)]"
          >
            <AnimatePresence mode="wait">
              {!isPlaying ? (
                <motion.button
                  key="thumbnail"
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play video"
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.5, ease }}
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
                  <motion.img
                    src="/images/home/video/thumbnail.jpg"
                    alt="Infinium Realty video thumbnail"
                    style={reduceMotion ? undefined : { y: thumbY }}
                    className="absolute inset-[-8%] h-[116%] w-[116%] max-w-none object-cover transition-transform duration-1400 ease-out group-hover:scale-[1.04]"
                  />

                  {/* tint + vignette */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-black/30 transition-opacity duration-500 group-hover:opacity-80" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.45)_100%)]" />

                  {/* moving glass reflection */}
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-[-30%] w-[20%] skew-x-[-18deg] bg-linear-to-r from-transparent via-white/[0.14] to-transparent blur-lg"
                      animate={{ x: ['0%', '800%'] }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        repeatDelay: 2,
                        ease: 'easeInOut',
                      }}
                    />
                  )}

                  {/* play button */}
                  <motion.span
                    style={{ x: sx, y: sy }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <PlayButton reduceMotion={reduceMotion} />
                  </motion.span>

                  {/* glass chips */}
                  {/* Desktop-only labels */}
                  <div className="hidden sm:block">
                    <div className="absolute right-7 bottom-7">
                      <Chip className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e6c48f] opacity-70" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e6c48f]" />
                        </span>
                        Play
                      </Chip>
                    </div>
                  </div>
                </motion.button>
              ) : (
                <motion.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7, ease }}
                  className="absolute inset-0"
                >
                  <iframe
                    src={embedUrl}
                    title="Infinium Realty Video"
                    className="absolute inset-0 h-full w-full"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* gold corner brackets (sit just outside the frame) */}
          <Corner className="-top-3 -left-3 border-t border-l sm:-top-4 sm:-left-4" />
          <Corner className="-top-3 -right-3 border-t border-r sm:-top-4 sm:-right-4" />
          <Corner className="-bottom-3 -left-3 border-b border-l sm:-bottom-4 sm:-left-4" />
          <Corner className="-right-3 -bottom-3 border-r border-b sm:-right-4 sm:-bottom-4" />
        </div>
      </div>
    </section>
  );
}
