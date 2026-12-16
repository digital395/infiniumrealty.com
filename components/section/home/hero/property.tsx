'use client';

import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import Image, { getImageProps } from 'next/image';
import { memo, useEffect, useId, useMemo, useState } from 'react';
import { Cormorant_Garamond, Great_Vibes, Inter } from 'next/font/google';

export type PropertySlideData = {
  type: 'property';

  /* Desktop: 1520 x 750 | Mobile: 400 x 767 */
  backgroundImage: string;
  mobileBackgroundImage?: string;

  buildingImage: string;

  /*
   * Example:
   * eyebrow: "Where elevated living begins"
   * title: "A New Standard"
   */
  eyebrow: string;
  title: string;

  configuration?: string;
  bhk?: string;
  apartmentType?: string;

  location: string;

  rera?: string;
  reraUrl?: string;
  reraQr?: string;
};

type Props = {
  slides: ReadonlyArray<{ type: string } | PropertySlideData>;
  active: number;
  slideMs?: number;
  defaultMobileBg?: string;
  showBuildingOnMobile?: boolean;
};

/* ================================================================
 * FONTS
 *
 * PERF: only the weights that are actually used are requested.
 *  - Cormorant: 400 (title) + 600 (BHK)
 *  - Inter: variable font = ONE file for every weight
 *    (was 5 separate weight files for Inter + 5 for Cormorant)
 * ================================================================ */

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-property-display',
  display: 'swap',
});

const signatureFont = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-property-script',
  display: 'swap',
});

const sansFont = Inter({
  subsets: ['latin'],
  variable: '--font-property-sans',
  display: 'swap',
});

/* ================================================================
 * BRAND TOKENS
 * ================================================================ */

const NAVY = '#182238';
const NAVY_DEEP = '#101827';
const CREAM = '#FFF9ED';
const GOLD = '#D89A5B';
const GOLD_LIGHT = '#E8BC8C';
const WHITE = '#FFFFFF';

/* ================================================================
 * SCALE + LAYOUT CONSTANTS
 *
 * Everything that sizes the headline lives here, so it can be nudged in
 * one place.
 *
 * Desktop alignment uses one shared left edge (7.4%) for the script letter,
 * the detail chips, the location and RERA.
 * ================================================================ */

const DESKTOP_SCALE = 1.6;
const MOBILE_SCALE = 0.88;

const EYEBROW_SIZE = 17;
const TITLE_SIZE = 30;

/*
 * Space after the script letter, in em of the script font. Great Vibes swashes
 * extend past the letter's own box, so this keeps them off the text.
 */
const LETTER_GAP = '0.18em';

/*
 * One unit = 1px of the 1520px (desktop) / 400px (mobile) design, expressed in
 * container-query width. Desktop and mobile only differ by the CSS variables
 * set on the root element, so the headline is rendered ONCE.
 *
 *   --k   = one design pixel in cqw
 *   --cap = cap for the minimum-size floor (mobile floors are limited to 8px)
 *   --i   = script letter size in design pixels
 */
const u = (px: number, min = 0) =>
  min ? `max(min(${min}px, var(--cap)), calc(${px} * var(--k)))` : `calc(${px} * var(--k))`;

const EASE = [0.22, 1, 0.36, 1] as const;

const BUILDING_SIZES = '(min-width: 768px) 52vw, 100vw';

/* ================================================================
 * ANIMATION VARIANTS (built once per reduced-motion value)
 * ================================================================ */

const makeVariants = (reduce: boolean) => {
  const transition = (duration: number) => ({ duration, ease: EASE });

  return {
    group: {
      hidden: { opacity: 1 },
      show: {
        opacity: 1,
        transition: {
          staggerChildren: reduce ? 0 : 0.1,
          delayChildren: reduce ? 0 : 0.12,
        },
      },
      exit: {
        opacity: 0,
        transition: { duration: reduce ? 0 : 0.25 },
      },
    } satisfies Variants,

    rise: {
      hidden: { opacity: 0, y: reduce ? 0 : 24 },
      show: { opacity: 1, y: 0, transition: transition(0.8) },
    } satisfies Variants,

    letter: {
      hidden: {
        opacity: 0,
        y: reduce ? 0 : 25,
        scale: reduce ? 1 : 0.92,
        rotate: reduce ? 0 : -4,
      },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        transition: transition(1.15),
      },
    } satisfies Variants,

    titleReveal: {
      hidden: reduce ? { opacity: 0 } : { y: '110%' },
      show: { opacity: 1, y: 0, transition: transition(1) },
    } satisfies Variants,

    arc: {
      hidden: reduce ? { opacity: 0 } : { opacity: 1, clipPath: 'inset(100% 0 0 0)' },
      show: {
        opacity: 1,
        clipPath: 'inset(0% 0 0 0)',
        transition: {
          duration: reduce ? 0 : 1.8,
          ease: 'easeInOut',
          delay: reduce ? 0 : 0.15,
        },
      },
    } satisfies Variants,

    band: {
      hidden: { opacity: 0, scaleX: reduce ? 1 : 0 },
      show: { opacity: 1, scaleX: 1, transition: transition(1) },
    } satisfies Variants,
  };
};

/* ================================================================
 * HELPERS
 * ================================================================ */

const isProperty = (slide: { type: string }): slide is PropertySlideData =>
  slide.type === 'property';

type WarmProps = { src: string; srcSet?: string; sizes?: string };

/* Download + decode an image in the background so it is ready when needed */
const warm = ({ src, srcSet, sizes }: WarmProps) => {
  const img = new window.Image();
  img.decoding = 'async';
  if (sizes) img.sizes = sizes;
  if (srcSet) img.srcset = srcSet;
  img.src = src;
};

const chipClass =
  'whitespace-nowrap rounded-sm bg-[#182238] font-medium uppercase leading-none text-[#FFF9ED]';

const chipStyle = {
  fontFamily: 'var(--font-property-sans)',
  fontSize: u(10.5, 10),
  letterSpacing: '0.15em',
  padding: `${u(6, 4)} ${u(10, 7)}`,
  boxShadow: '0 10px 22px -12px rgba(24,34,56,0.9)',
} as const;

function PropertyHeroSlide({
  slides,
  active,
  slideMs = 5000,
  defaultMobileBg = '/images/banner/mobile-bg.webp',
  showBuildingOnMobile = true,
}: Props) {
  const reduce = !!useReducedMotion();

  // strip everything that is not a safe id character (React 19 ids contain « »)
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const variants = useMemo(() => makeVariants(reduce), [reduce]);

  // remembers a QR that failed to load, so no broken-image icon is shown
  const [brokenQr, setBrokenQr] = useState<string | null>(null);

  const current = slides[active];
  const slide = current && isProperty(current) ? current : null;

  // the first slide is the one that matters for page speed (LCP)
  const first = active === 0;

  /* ================================================================
   * HEADLINE TEXT (split once, not on every render)
   * ================================================================ */

  const eyebrow = slide?.eyebrow;
  const title = slide?.title;

  const { lead, tail, firstLetter, restOfTitle } = useMemo(() => {
    const words = (eyebrow ?? '').trim().split(/\s+/);
    const heading = (title ?? '').trim();

    return {
      lead: words.slice(0, -2).join(' '),
      tail: words.slice(-2).join(' '),
      firstLetter: heading.charAt(0),
      restOfTitle: heading.slice(1).trim(),
    };
  }, [eyebrow, title]);

  /* ================================================================
   * BACKGROUND SOURCES (memoised: getImageProps is not free)
   * ================================================================ */

  const desktopBg = slide?.backgroundImage;
  const mobileBg = slide?.mobileBackgroundImage ?? defaultMobileBg;

  const background = useMemo(() => {
    if (!desktopBg) return null;

    const common = {
      alt: '',
      fill: true as const,
      sizes: '100vw',
      quality: 85,
      className: 'object-cover object-center',
      // only the very first slide competes for bandwidth; the rest load normally
      ...(first ? { priority: true } : { loading: 'eager' as const }),
    };

    const { props: desktopProps } = getImageProps({ ...common, src: desktopBg });

    const {
      props: { srcSet: mobileSet, ...mobileProps },
    } = getImageProps({ ...common, src: mobileBg });

    return { desktopSet: desktopProps.srcSet, mobileSet, mobileProps };
  }, [desktopBg, mobileBg, first]);

  /* ================================================================
   * PRELOAD THE NEXT PROPERTY SLIDE
   *
   * Only the active slide is mounted, so without this the next building and
   * background start downloading *after* the transition begins and pop in late.
   * ================================================================ */

  useEffect(() => {
    if (slides.length < 2) return;

    const next = slides[(active + 1) % slides.length];

    if (!next || !isProperty(next)) return;

    warm(
      getImageProps({
        alt: '',
        src: next.buildingImage,
        width: 1200,
        height: 1300,
        sizes: BUILDING_SIZES,
      }).props,
    );

    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    warm(
      getImageProps({
        alt: '',
        src: isDesktop ? next.backgroundImage : (next.mobileBackgroundImage ?? defaultMobileBg),
        fill: true,
        sizes: '100vw',
        quality: 85,
      }).props,
    );
  }, [slides, active, defaultMobileBg]);

  if (!slide || !background) {
    return null;
  }

  return (
    <LazyMotion features={domAnimation}>
      {/*
        --k / --cap are the two unit variables used by u():
          mobile : --k = MOBILE_SCALE / 4     = 0.22cqw      --cap = 8px
          desktop: --k = DESKTOP_SCALE / 15.2 = 0.105263cqw  --cap = no cap
        (keep these literals in sync with DESKTOP_SCALE / MOBILE_SCALE above)
      */}
      <div
        className={`${displayFont.variable} ${signatureFont.variable} ${sansFont.variable} @container absolute inset-0 overflow-hidden [--cap:8px] [--i:125] [--k:0.22cqw] md:[--cap:99999px] md:[--i:165] md:[--k:0.105263cqw]`}
      >
        <div className="absolute inset-0">
          {/* ==========================================================
              BACKGROUND
              ========================================================== */}

          <AnimatePresence mode="sync">
            <m.div
              key={`background-${active}`}
              initial={{ opacity: 0, scale: reduce ? 1 : 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.8 }}
              className="absolute inset-0 z-0"
            >
              <picture className="absolute inset-0 block h-full w-full">
                <source media="(min-width: 768px)" srcSet={background.desktopSet} />

                <source media="(max-width: 767px)" srcSet={background.mobileSet} />

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...background.mobileProps} alt="" />
              </picture>
            </m.div>
          </AnimatePresence>

          {/* ==========================================================
              DARK PREMIUM OVERLAY
              ========================================================== */}

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-1"
            style={{
              background: `linear-gradient(90deg, rgba(16,24,39,0.28) 0%, rgba(16,24,39,0.08) 38%, rgba(16,24,39,0.02) 65%, rgba(16,24,39,0.16) 100%)`,
            }}
          />

          {/* ==========================================================
              NAVY ARC
              PERF: will-change keeps the (blurred) arc on its own raster layer,
              so the clip-path reveal doesn't re-run the SVG blur every frame.
              ========================================================== */}

          <AnimatePresence mode="sync">
            <m.div
              key={`arc-${active}`}
              variants={variants.arc}
              initial="hidden"
              animate="show"
              exit={{
                opacity: 0,
                transition: { duration: reduce ? 0 : 0.25 },
              }}
              aria-hidden
              style={{ willChange: reduce ? 'auto' : 'clip-path, opacity' }}
              className="pointer-events-none absolute inset-0 z-3"
            >
              {/* DESKTOP */}

              <svg
                viewBox="0 0 1520 750"
                preserveAspectRatio="none"
                fill="none"
                className="hidden h-full w-full md:block"
              >
                <defs>
                  <linearGradient
                    id={`${uid}-dg`}
                    gradientUnits="userSpaceOnUse"
                    x1="610"
                    y1="750"
                    x2="670"
                    y2="0"
                  >
                    <stop offset="0" stopColor={NAVY} stopOpacity="0" />
                    <stop offset="0.18" stopColor={NAVY} stopOpacity="0.30" />
                    <stop offset="0.5" stopColor={NAVY} stopOpacity="0.72" />
                    <stop offset="0.85" stopColor={NAVY} stopOpacity="0.38" />
                    <stop offset="1" stopColor={NAVY} stopOpacity="0" />
                  </linearGradient>

                  <filter id={`${uid}-db`} x="-30%" y="-10%" width="160%" height="120%">
                    <feGaussianBlur stdDeviation="7" />
                  </filter>
                </defs>

                <path
                  d="M560 -10 C700 40 790 260 730 470 C700 580 650 670 600 760 C634 668 682 574 712 466 C772 262 686 44 560 -10 Z"
                  fill={`url(#${uid}-dg)`}
                  filter={`url(#${uid}-db)`}
                  opacity="0.65"
                />

                <path
                  d="M560 -10 C700 40 790 260 730 470 C700 580 650 670 600 760 C634 668 682 574 712 466 C772 262 686 44 560 -10 Z"
                  fill={`url(#${uid}-dg)`}
                />
              </svg>

              {/* MOBILE */}

              <svg
                viewBox="0 0 400 767"
                preserveAspectRatio="none"
                fill="none"
                className="block h-full w-full md:hidden"
              >
                <defs>
                  <linearGradient
                    id={`${uid}-mg`}
                    gradientUnits="userSpaceOnUse"
                    x1="330"
                    y1="767"
                    x2="290"
                    y2="0"
                  >
                    <stop offset="0" stopColor={NAVY} stopOpacity="0" />
                    <stop offset="0.18" stopColor={NAVY} stopOpacity="0.30" />
                    <stop offset="0.5" stopColor={NAVY} stopOpacity="0.68" />
                    <stop offset="0.85" stopColor={NAVY} stopOpacity="0.35" />
                    <stop offset="1" stopColor={NAVY} stopOpacity="0" />
                  </linearGradient>

                  <filter id={`${uid}-mb`} x="-30%" y="-10%" width="160%" height="120%">
                    <feGaussianBlur stdDeviation="4" />
                  </filter>
                </defs>

                <path
                  d="M270 -10 C350 40 410 260 385 470 C372 580 350 680 330 780 C346 684 362 582 372 466 C396 262 352 44 270 -10 Z"
                  fill={`url(#${uid}-mg)`}
                  filter={`url(#${uid}-mb)`}
                  opacity="0.65"
                />

                <path
                  d="M270 -10 C350 40 410 260 385 470 C372 580 350 680 330 780 C346 684 362 582 372 466 C396 262 352 44 270 -10 Z"
                  fill={`url(#${uid}-mg)`}
                />
              </svg>
            </m.div>
          </AnimatePresence>

          {/* ==========================================================
              LOCATION BAND
              ========================================================== */}

          <AnimatePresence mode="sync">
            <m.div
              key={`band-${active}`}
              variants={variants.band}
              initial="hidden"
              animate="show"
              exit={{
                opacity: 0,
                transition: { duration: reduce ? 0 : 0.25 },
              }}
              style={{
                transformOrigin: 'left',
                background: `linear-gradient(90deg, rgba(255,249,237,0.08) 0%, rgba(255,249,237,0.40) 45%, rgba(255,249,237,0.10) 100%)`,
              }}
              className="pointer-events-none absolute inset-x-0 top-[43%] z-4 h-[clamp(30px,8cqw,44px)] border-y border-[#FFF9ED]/45 backdrop-blur-xs md:top-[70%] md:h-[max(32px,3.2cqw)]"
            >
              <div className="absolute inset-y-0 left-0 flex w-full items-center justify-center md:left-[7.4%] md:w-auto md:justify-start">
                <span
                  className="pl-[0.42em] text-[max(10px,3cqw)] font-semibold tracking-[0.42em] whitespace-nowrap uppercase md:pl-0 md:text-[max(10px,1.05cqw)] md:tracking-[0.5em]"
                  style={{
                    fontFamily: 'var(--font-property-sans)',
                    color: NAVY,
                  }}
                >
                  {slide.location}
                </span>
              </div>
            </m.div>
          </AnimatePresence>

          {/* ==========================================================
              BUILDING
              ========================================================== */}

          <AnimatePresence mode="wait">
            {showBuildingOnMobile && (
              <m.div
                key={`building-${active}`}
                initial={{ opacity: 0, y: reduce ? 0 : '100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : '8%' }}
                transition={{
                  duration: reduce ? 0 : 1.25,
                  delay: reduce ? 0 : 0.05,
                  ease: EASE,
                }}
                className="pointer-events-none absolute inset-0 z-5"
              >
                <m.div
                  initial={{ scale: 1 }}
                  animate={{ scale: reduce ? 1 : 1.035 }}
                  transition={{
                    duration: reduce ? 0 : slideMs / 1000,
                    ease: 'linear',
                  }}
                  style={{
                    transformOrigin: '50% 100%',
                    willChange: reduce ? 'auto' : 'transform',
                  }}
                  className="absolute bottom-0 left-1/2 flex h-[64%] -translate-x-1/2 justify-center md:right-[2.5%] md:left-auto md:h-[96%] md:translate-x-0 md:justify-end"
                >
                  <Image
                    src={slide.buildingImage}
                    alt=""
                    width={1200}
                    height={1300}
                    {...(first ? { priority: true } : { loading: 'eager' as const })}
                    sizes={BUILDING_SIZES}
                    className="h-full w-auto max-w-none object-contain select-none"
                    draggable={false}
                  />
                </m.div>
              </m.div>
            )}
          </AnimatePresence>

          {/* ==========================================================
              COPY
              ========================================================== */}

          <AnimatePresence mode="wait">
            <m.div
              key={`copy-${active}`}
              variants={variants.group}
              initial="hidden"
              animate="show"
              exit="exit"
              className="pointer-events-none absolute inset-0 z-10"
            >
              {/* HEADLINE (single tree for mobile + desktop) */}

              {/*
                Grid instead of fixed offsets:
                  column 1 = script letter, column 2 = text.
                The letter shares its baseline with the title, and the text can
                never slide underneath it, whatever the letter or title is.
              */}
              <div className="absolute top-[9%] right-[4%] left-[6%] grid grid-cols-[auto_minmax(0,1fr)] items-baseline md:top-[21%] md:right-auto md:left-[7.4%] md:grid-cols-[auto_auto]">
                {/* EYEBROW */}

                <m.p
                  variants={variants.rise}
                  className="col-start-2 uppercase md:whitespace-nowrap"
                  style={{
                    fontFamily: 'var(--font-property-sans)',
                    fontSize: u(EYEBROW_SIZE, 11),
                    lineHeight: 1.2,
                    letterSpacing: '0.04em',
                    color: NAVY,
                    fontWeight: 400,
                    marginBottom: u(6),
                  }}
                >
                  {lead && <span className="font-light">{lead} </span>}

                  <span style={{ color: NAVY_DEEP, fontWeight: 700 }}>{tail}</span>
                </m.p>

                {/* LARGE SIGNATURE LETTER */}

                <m.span
                  variants={variants.letter}
                  aria-hidden
                  className="col-start-1 row-start-2"
                  style={{
                    fontFamily: 'var(--font-property-script)',
                    fontSize: 'calc(var(--i) * var(--k))',
                    // zero height: the big letter doesn't push the rows apart
                    lineHeight: 0,
                    paddingRight: LETTER_GAP,
                    color: GOLD,
                    textShadow: '0 8px 32px rgba(24,34,56,0.18)',
                  }}
                >
                  {firstLetter}
                </m.span>

                {/* MAIN TITLE */}

                <span
                  className="col-start-2 row-start-2 block overflow-hidden md:whitespace-nowrap"
                  style={{ paddingBottom: u(7), paddingRight: u(10) }}
                >
                  <m.h1
                    variants={variants.titleReveal}
                    aria-label={slide.title}
                    className="text-balance"
                    style={{
                      fontFamily: 'var(--font-property-display)',
                      fontSize: u(TITLE_SIZE, 20),
                      lineHeight: 1.05,
                      letterSpacing: '0.015em',
                      color: WHITE,
                      fontWeight: 400,
                      textTransform: 'uppercase',
                      textShadow: '0 3px 26px rgba(16,24,39,0.45)',
                    }}
                  >
                    <span aria-hidden>{restOfTitle}</span>
                  </m.h1>
                </span>

                {/* GOLD ACCENT LINE */}

                <m.div
                  variants={variants.rise}
                  className="col-start-2"
                  style={{
                    marginTop: u(6),
                    width: u(54),
                    height: u(2),
                    background: `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT})`,
                  }}
                />

                {/* PROPERTY DETAILS (same left edge as the script letter) */}

                <m.div
                  variants={variants.rise}
                  className="col-span-2 flex flex-wrap items-center"
                  style={{ marginTop: u(26), gap: u(10, 6) }}
                >
                  {slide.configuration && (
                    <span className={chipClass} style={chipStyle}>
                      {slide.configuration}
                    </span>
                  )}

                  {slide.bhk && (
                    <span
                      className="whitespace-nowrap lining-nums"
                      style={{
                        fontFamily: 'var(--font-property-display)',
                        fontSize: u(16, 13),
                        lineHeight: 1,
                        letterSpacing: '0.03em',
                        color: CREAM,
                        fontWeight: 600,
                      }}
                    >
                      {slide.bhk}
                    </span>
                  )}

                  {slide.apartmentType && (
                    <span className={chipClass} style={chipStyle}>
                      {slide.apartmentType}
                    </span>
                  )}
                </m.div>
              </div>

              {/* ======================================================
                  RERA
                  ====================================================== */}

              {slide.rera && (
                <m.div
                  variants={variants.rise}
                  className="pointer-events-auto absolute right-[4%] bottom-[5%] flex items-center gap-2.5 rounded-md bg-[#FFF9ED]/85 px-2.5 py-1.5 text-[#182238] backdrop-blur-md md:right-auto md:bottom-[7%] md:left-[7.4%] md:gap-[0.9cqw] md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-none"
                >
                  {slide.reraQr && slide.reraQr !== brokenQr && (
                    <>
                      <Image
                        src={slide.reraQr}
                        alt="RERA QR code"
                        width={64}
                        height={64}
                        onError={() => setBrokenQr(slide.reraQr ?? null)}
                        className="h-9 w-9 md:h-[max(42px,3.1cqw)] md:w-[max(42px,3.1cqw)]"
                      />

                      <span
                        aria-hidden
                        className="h-9 w-px bg-[#182238]/45 md:h-[max(42px,3.1cqw)]"
                      />
                    </>
                  )}

                  <div
                    className="text-[9px] leading-[1.45] md:text-[max(9.5px,0.78cqw)]"
                    style={{ fontFamily: 'var(--font-property-sans)' }}
                  >
                    <p className="font-semibold">RERA</p>

                    <p>{slide.rera}</p>

                    {slide.reraUrl && <p>{slide.reraUrl}</p>}
                  </div>
                </m.div>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </LazyMotion>
  );
}

export default memo(PropertyHeroSlide);
