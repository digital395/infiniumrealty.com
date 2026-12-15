'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { memo, useEffect, useId, useRef, useState } from 'react';
import { footerData, type FooterLink } from '@/data/footer';

const ease = [0.22, 1, 0.36, 1] as const;

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

/* Hoisted so framer never receives new object identities on re-render */
const VIEWPORT_25 = { once: true, amount: 0.25 } as const;
const VIEWPORT_15 = { once: true, amount: 0.15 } as const;
const VIEWPORT_30 = { once: true, amount: 0.3 } as const;
const VIEWPORT_ONCE = { once: true } as const;
const SPRING = { stiffness: 220, damping: 16 } as const;
const PANEL_TRANSITION = { duration: 0.5, ease } as const;
const DIVIDER_TRANSITION = { duration: 0.9, ease, delay: 0.1 } as const;
const DIVIDER_STYLE = { transformOrigin: 'left' } as const;
const TAP = { scale: 0.9 } as const;

const FOOTER_CSS = `
@keyframes ft-blob-a{0%,100%{transform:translate3d(0,0,0) scale(1)}33.33%{transform:translate3d(90px,50px,0) scale(1.15)}66.66%{transform:translate3d(-30px,110px,0) scale(.9)}}
@keyframes ft-blob-b{0%,100%{transform:translate3d(0,0,0) scale(1)}33.33%{transform:translate3d(-80px,-70px,0) scale(.9)}66.66%{transform:translate3d(30px,60px,0) scale(1.15)}}
@keyframes ft-blob-c{0%,100%{transform:translate3d(0,0,0) scale(1)}33.33%{transform:translate3d(-70px,-60px,0) scale(1.12)}66.66%{transform:translate3d(80px,-20px,0) scale(.92)}}
@keyframes ft-float{0%,100%{transform:translate3d(0,0,0);opacity:var(--o0)}50%{transform:translate3d(var(--x),var(--y),0);opacity:.35}}
@keyframes ft-shimmer{0%{transform:translate3d(-100%,0,0)}75%,100%{transform:translate3d(300%,0,0)}}
.ft-blob-a{animation:ft-blob-a 18s ease-in-out infinite}
.ft-blob-b{animation:ft-blob-b 22s ease-in-out infinite}
.ft-blob-c{animation:ft-blob-c 20s ease-in-out infinite}
.ft-p{animation:ft-float var(--dur) ease-in-out var(--delay) infinite}
.ft-shimmer{animation:ft-shimmer 6s linear infinite}
.ft-blob-a,.ft-blob-b,.ft-blob-c,.ft-p,.ft-shimmer{will-change:transform}
.ft-root[data-inview="false"] .ft-blob-a,
.ft-root[data-inview="false"] .ft-blob-b,
.ft-root[data-inview="false"] .ft-blob-c,
.ft-root[data-inview="false"] .ft-p,
.ft-root[data-inview="false"] .ft-shimmer{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){
  .ft-blob-a,.ft-blob-b,.ft-blob-c,.ft-p,.ft-shimmer{animation:none!important}
}
`;

/** Particle data is computed once, not on every render */
const PARTICLES = Array.from({ length: 32 }, (_, i) => {
  const size = 1 + (i % 3) * 0.7;
  const dir = i % 2 === 0 ? 1 : -1;
  return {
    key: i,
    base: {
      left: `${(i * 37) % 100}%`,
      top: `${(i * 61) % 100}%`,
      width: size,
      height: size,
      boxShadow: '0 0 8px rgba(226,201,142,0.35)',
    },
    staticOpacity: 0.18 + (i % 4) * 0.06,
    animated: {
      '--o0': 0.12 + (i % 3) * 0.04,
      '--x': `${dir * (15 + (i % 4) * 8)}px`,
      '--y': `${-(35 + (i % 5) * 10)}px`,
      '--dur': `${10 + (i % 7) * 2}s`,
      '--delay': `${-(i % 9) * 1.2}s`,
    } as Record<string, string | number>,
  };
});

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const FooterAnchor = memo(function FooterAnchor({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(href);
  const isWeb = /^https?:\/\//i.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        target={isWeb ? '_blank' : undefined}
        rel={isWeb ? 'noopener noreferrer' : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
});

/** Link with a gold dot that grows and an underline that sweeps in. */
const SweepLink = memo(function SweepLink({ item }: { item: FooterLink }) {
  return (
    <FooterAnchor
      href={item.href}
      className="group/link relative inline-flex max-w-full items-center gap-2 py-1 text-[12px] leading-[1.45] text-[#c7c9d4] transition-colors duration-300 hover:text-[#f1deaa] sm:py-0.5 lg:text-[12.5px] 2xl:text-[14px] min-[120rem]:text-[16px] min-[160rem]:gap-3 min-[160rem]:text-[20px]"
    >
      <span
        aria-hidden="true"
        className="h-1 w-1 shrink-0 rounded-full bg-[#c9a96e]/60 transition-[transform,background-color] duration-300 group-hover/link:scale-[2] group-hover/link:bg-[#e2c98e] min-[160rem]:h-1.5 min-[160rem]:w-1.5"
      />
      <span className="relative min-w-0 wrap-anywhere">
        {item.label}
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#e2c98e] transition-transform duration-300 ease-out group-hover/link:scale-x-100"
        />
      </span>
    </FooterAnchor>
  );
});

/** Social button that gently follows the cursor (magnetic effect). */
const MagneticSocial = memo(function MagneticSocial({
  href,
  name,
  icon,
  disabled,
}: {
  href: string;
  name: string;
  icon: string;
  disabled: boolean;
}) {
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      style={{ x, y }}
      onMouseMove={
        disabled
          ? undefined
          : (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
              y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
            }
      }
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={TAP}
      className="group relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/3 text-[#e8e5df] transition-colors duration-300 hover:border-[#e2c98e] hover:text-[#171d4b] min-[120rem]:h-14 min-[120rem]:w-14 min-[160rem]:h-18 min-[160rem]:w-18"
    >
      {/* gold fill rising from the bottom on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-full bg-[#e2c98e] transition-transform duration-300 ease-out group-hover:translate-y-0"
      />
      <span className="relative">
        <SocialIcon name={icon} />
      </span>
    </motion.a>
  );
});

const SocialIcon = memo(function SocialIcon({ name }: { name: string }) {
  const size =
    'h-[18px] w-[18px] min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8';
  const common = { className: size, fill: 'currentColor', 'aria-hidden': true };

  switch (name) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M14.2 8.2h2V5.1c-.35-.04-1.55-.15-2.95-.15-2.92 0-4.92 1.78-4.92 5.04v2.81H5.1v3.47h3.23v8.7h3.96v-8.7h3.1l.49-3.47h-3.59V10.3c0-1 .27-1.68 1.91-1.68Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={size} fill="none" aria-hidden="true">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M5.2 8.2H2V21h3.2V8.2ZM3.6 3A1.9 1.9 0 1 0 3.6 6.8 1.9 1.9 0 0 0 3.6 3ZM21 13.65c0-3.85-2.05-5.65-4.78-5.65-2.2 0-3.18 1.21-3.73 2.06V8.2H9.3V21h3.19v-6.34c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.92 2.07 3.4V21H21v-7.35Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M21.58 7.19a2.98 2.98 0 0 0-2.1-2.1C17.63 4.6 12 4.6 12 4.6s-5.63 0-7.48.49a2.98 2.98 0 0 0-2.1 2.1c-.5 1.85-.5 5.71-.5 5.71s0 3.86.5 5.71a2.98 2.98 0 0 0 2.1 2.1c1.85.49 7.48.49 7.48.49s5.63 0 7.48-.49a2.98 2.98 0 0 0 2.1-2.1c.5-1.85.5-5.71.5-5.71s0-3.86-.5-5.71ZM10.1 16.3V9.5l5.9 3.4-5.9 3.4Z" />
        </svg>
      );
    case 'x':
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M18.244 2H21.5l-7.11 8.13L22.75 22h-6.605l-5.17-6.76L5.06 22H1.8l7.604-8.69L1.25 2H8.02l4.673 6.18L18.244 2Zm-1.15 17.85h1.805L6.98 4.03H5.043L17.094 19.85Z" />
        </svg>
      );
    default:
      return null;
  }
});

/** Plain CSS rotation: same easing and duration, no animation library needed. */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-6 min-[160rem]:w-6 ${
        open ? 'rotate-180' : ''
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Static background layers (memoized: not re-rendered when the        */
/* directory opens or closes)                                          */
/* ------------------------------------------------------------------ */

const BackgroundLayers = memo(function BackgroundLayers({ reduce }: { reduce: boolean }) {
  return (
    <>
      {/* Background image + overlay */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src={footerData.backgroundImage}
          alt=""
          fill
          sizes="100vw"
          quality={65}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#111735]/80" />
      </div>

      {/* Animated background particles + blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {!reduce && (
          <>
            <div className="ft-blob-a absolute -top-6 -left-40 h-104 w-104 bg-[radial-gradient(closest-side,rgba(201,169,110,0.14),transparent)] min-[120rem]:h-160 min-[120rem]:w-160" />
            <div className="ft-blob-b absolute top-1/4 -right-48 h-128 w-lg bg-[radial-gradient(closest-side,rgba(109,123,199,0.14),transparent)] min-[120rem]:h-192 min-[120rem]:w-3xl" />
            <div className="ft-blob-c absolute -bottom-46 left-1/3 h-112 w-md bg-[radial-gradient(closest-side,rgba(226,201,142,0.1),transparent)] min-[120rem]:h-168 min-[120rem]:w-2xl" />
          </>
        )}

        {/* Floating particles */}
        <div className="absolute inset-0">
          {PARTICLES.map((p) => (
            <span
              key={p.key}
              className={
                reduce
                  ? 'absolute rounded-full bg-[#e2c98e]'
                  : 'ft-p absolute rounded-full bg-[#e2c98e]'
              }
              style={
                reduce
                  ? { ...p.base, opacity: p.staticOpacity }
                  : ({ ...p.base, ...p.animated } as React.CSSProperties)
              }
            />
          ))}
        </div>
      </div>
    </>
  );
});

/** Top gold light-line with travelling shimmer (transform only, no layout) */
const TopLine = memo(function TopLine({ reduce }: { reduce: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-px overflow-hidden bg-[#c9a96e]/25"
    >
      {!reduce && (
        <span className="ft-shimmer absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,#f1deaa,transparent)]" />
      )}
    </div>
  );
});

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const reduce = useReducedMotion() ?? false;
  const uid = useId();
  const rootRef = useRef<HTMLElement | null>(null);

  const [open, setOpen] = useState(false);

  /*
   * Pause every looping animation while the footer is off-screen.
   * Written straight to the DOM (no React state) so scrolling never
   * triggers a re-render of the footer.
   */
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

  /*
   * Cursor spotlight. It used to repaint a full-footer radial gradient on
   * every mouse move. Now it is a fixed-size glow moved with a transform
   * (GPU-composited). Size = 2 x max(380px, 20% of footer width), same as before.
   */
  const mx = useMotionValue(-2000);
  const my = useMotionValue(-2000);

  const initial = reduce ? false : 'hidden';
  const reveal = reduce ? undefined : 'visible';

  const rows = footerData.seoRows;

  return (
    <footer
      ref={rootRef}
      data-inview="false"
      onMouseMove={
        reduce
          ? undefined
          : (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(e.clientX - r.left);
              my.set(e.clientY - r.top);
            }
      }
      className="ft-root relative isolate w-full overflow-hidden bg-[#171d4b] text-white"
    >
      <style>{FOOTER_CSS}</style>

      <BackgroundLayers reduce={reduce} />

      {/* Cursor-following gold glow */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{
            x: mx,
            y: my,
            width: 'max(760px, 40%)',
            aspectRatio: '1 / 1',
            marginLeft: 'calc(max(380px, 20%) * -1)',
            marginTop: 'calc(max(380px, 20%) * -1)',
            backgroundImage:
              'radial-gradient(circle closest-side, rgba(226,201,142,0.11), transparent 70%)',
            willChange: 'transform',
          }}
          className="pointer-events-none absolute top-0 left-0 -z-10 hidden lg:block"
        />
      )}

      <TopLine reduce={reduce} />

      <div className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-[3.5%] lg:py-8 min-[120rem]:max-w-[112rem] min-[120rem]:py-12 min-[160rem]:max-w-[144rem] min-[160rem]:py-16">
        {/* Header: logo + back to top */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={VIEWPORT_25}
          className="flex flex-wrap items-center justify-between gap-3 sm:gap-4"
        >
          <motion.div variants={itemVariants}>
            <Link href="/" className="inline-flex shrink-0">
              <Image
                src={footerData.logo.src}
                alt={footerData.logo.alt}
                width={320}
                height={130}
                sizes="(min-width: 2560px) 288px, (min-width: 1920px) 208px, (min-width: 768px) 144px, (min-width: 640px) 128px, 112px"
                className="h-auto w-28 object-contain transition-opacity duration-300 hover:opacity-80 sm:w-32 md:w-36 min-[120rem]:w-52 min-[160rem]:w-72"
              />
            </Link>
          </motion.div>

          <motion.button
            variants={itemVariants}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-[10.5px] tracking-widest text-[#d0d0d5] uppercase transition-colors duration-300 hover:border-[#e2c98e] hover:text-[#e2c98e] 2xl:text-[12px] min-[120rem]:px-5 min-[120rem]:py-2.5 min-[120rem]:text-[14px] min-[160rem]:px-7 min-[160rem]:py-3.5 min-[160rem]:text-[18px]"
          >
            Back to top
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </motion.button>
        </motion.div>

        {/* Divider that draws itself */}
        <motion.div
          initial={reduce ? false : { scaleX: 0, opacity: 0 }}
          whileInView={reduce ? undefined : { scaleX: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={DIVIDER_TRANSITION}
          style={DIVIDER_STYLE}
          className="mt-5 h-px w-full bg-[linear-gradient(90deg,#c9a96e,rgba(255,255,255,0.18)_40%,transparent)] min-[120rem]:mt-7"
        />

        {/* Explore: all links */}
        <section aria-label="Explore" className="mt-5 min-[120rem]:mt-7">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={`${uid}-panel`}
            className="group mx-auto flex items-center gap-2 py-1 text-[11px] tracking-[0.12em] text-[#aeb1c0] uppercase transition-colors duration-300 hover:text-[#e2c98e] 2xl:text-[12.5px] min-[120rem]:gap-3 min-[120rem]:text-[15px] min-[160rem]:text-[19px]"
          >
            <span className="h-px w-5 bg-current opacity-40 transition-[width] duration-300 group-hover:w-12 sm:w-8" />
            {open ? 'Hide directory' : 'Explore all links'}
            <Chevron open={open} />
            <span className="h-px w-5 bg-current opacity-40 transition-[width] duration-300 group-hover:w-12 sm:w-8" />
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={`${uid}-panel`}
                key="panel"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={reduce ? undefined : { opacity: 1, height: 'auto' }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={PANEL_TRANSITION}
                className="overflow-hidden"
              >
                <div className="mt-6 space-y-8 min-[120rem]:mt-8 min-[120rem]:space-y-10">
                  {rows.map((row, rowIndex) => (
                    <section key={rowIndex}>
                      <motion.div
                        variants={staggerVariants}
                        initial={reduce ? false : 'hidden'}
                        animate={reduce ? undefined : 'visible'}
                        className="grid grid-cols-1 gap-3 min-[30rem]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-5 min-[120rem]:gap-6 min-[160rem]:gap-8"
                      >
                        {row.columns.map((column) => (
                          <motion.div
                            key={column.title}
                            variants={itemVariants}
                            className="min-w-0 rounded-xl border border-white/[0.07] bg-white/2.5 p-4 transition-colors duration-300 hover:border-[#c9a96e]/40 hover:bg-white/4.5 min-[120rem]:p-6 min-[160rem]:p-8"
                          >
                            <h4 className="text-brand-gold mb-3 text-[12px] leading-snug tracking-[0.06em] uppercase sm:text-[12.5px] 2xl:text-[14px] min-[120rem]:mb-4 min-[120rem]:text-[16px] min-[160rem]:text-[20px]">
                              {column.title}
                            </h4>

                            <ul className="space-y-1 min-[120rem]:space-y-2">
                              {column.items.map((item) => (
                                <li key={item.label}>
                                  <SweepLink item={item} />
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </motion.div>
                    </section>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Contact + Social */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={VIEWPORT_15}
          className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8 min-[120rem]:mt-10 min-[120rem]:gap-12"
        >
          <motion.div variants={itemVariants} className="min-w-0">
            <h3 className="mb-3 flex items-center gap-3 text-[14px] tracking-[0.08em] text-[#e2c98e] uppercase sm:text-[15px] 2xl:text-[17px] min-[120rem]:mb-4 min-[120rem]:text-[20px] min-[160rem]:text-[26px]">
              {footerData.contact.title}
              <span className="h-px flex-1 bg-linear-to-r from-[#c9a96e]/50 to-transparent" />
            </h3>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3 min-[120rem]:gap-4">
              {footerData.contact.details.map((detail, index) => (
                <FooterAnchor
                  key={`${detail.label}-${index}`}
                  href={detail.href}
                  className="group block min-w-0 rounded-lg border border-white/8 bg-white/3 px-3.5 py-2.5 transition-[transform,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#c9a96e]/50 hover:bg-white/6 min-[120rem]:px-5 min-[120rem]:py-4 min-[160rem]:px-7 min-[160rem]:py-5"
                >
                  <span className="block text-[10px] tracking-widest text-[#aeb1c0] uppercase 2xl:text-[11.5px] min-[120rem]:text-[13px] min-[160rem]:text-[16px]">
                    {detail.label}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] wrap-anywhere text-[#e0e0e6] transition-colors duration-300 group-hover:text-[#f1deaa] sm:text-[13px] 2xl:text-[14.5px] min-[120rem]:mt-1 min-[120rem]:text-[17px] min-[160rem]:text-[21px]">
                    {detail.value}
                  </span>
                </FooterAnchor>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex min-w-0 flex-col gap-3 lg:items-end">
            <span className="text-[10.5px] tracking-[0.14em] text-[#aeb1c0] uppercase 2xl:text-[12px] min-[120rem]:text-[14px] min-[160rem]:text-[18px]">
              Follow us
            </span>
            <div className="flex flex-wrap items-center gap-2.5 min-[120rem]:gap-4">
              {footerData.socialLinks.map((social) => (
                <MagneticSocial key={social.name} {...social} disabled={reduce} />
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={initial}
          whileInView={reveal}
          viewport={VIEWPORT_30}
          variants={itemVariants}
          className="mt-7 border-t border-white/15 pt-4 min-[120rem]:mt-10 min-[120rem]:pt-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
            <p className="text-[10px] tracking-[0.06em] text-[#a3a6b4] sm:text-[10.5px] 2xl:text-[12px] min-[120rem]:text-[14px] min-[160rem]:text-[18px]">
              {footerData.copyright}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 min-[120rem]:gap-x-6">
              {footerData.policies.map((item) => (
                <FooterAnchor
                  key={item.label}
                  href={item.href}
                  className="relative text-[10px] text-[#a3a6b4] transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#e2c98e] after:transition-transform after:duration-300 hover:text-[#e2c98e] hover:after:scale-x-100 sm:text-[11px] 2xl:text-[12.5px] min-[120rem]:text-[14px] min-[160rem]:text-[18px]"
                >
                  {item.label}
                </FooterAnchor>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
