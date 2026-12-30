'use client';

import Image, { getImageProps } from 'next/image';
import { memo, useEffect, useId, useMemo, useState, type CSSProperties } from 'react';
import { Cormorant_Garamond, Great_Vibes, Inter } from 'next/font/google';

export type PropertySlideData = {
  type: 'property';
  backgroundImage: string;
  mobileBackgroundImage?: string;
  buildingImage: string;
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

export type PropertyLabels = { rera: string; reraQrAlt: string };

type Props = {
  slides: ReadonlyArray<{ type: string } | PropertySlideData>;
  active: number;
  slideMs?: number;
  labels: PropertyLabels;
};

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

const NAVY = '#182238';
const NAVY_DEEP = '#101827';
const CREAM = '#FFF9ED';
const GOLD = '#D89A5B';
const GOLD_LIGHT = '#E8BC8C';

const u = (px: number, min = 0) =>
  min ? `max(min(${min}px, var(--cap)), calc(${px} * var(--k)))` : `calc(${px} * var(--k))`;

const d = (n: number): CSSProperties => ({ '--d': `${0.12 + n * 0.1}s` }) as CSSProperties;

const BUILDING_SIZES = '(min-width: 1024px) 52vw, 100vw';

const chipClass =
  'whitespace-nowrap rounded-sm bg-[#182238] font-medium uppercase leading-none text-[#FFF9ED]';
const chipStyle: CSSProperties = {
  fontFamily: 'var(--font-property-sans)',
  fontSize: u(10.5, 10),
  letterSpacing: '0.15em',
  padding: `${u(6, 4)} ${u(10, 7)}`,
  boxShadow: '0 10px 22px -12px rgba(24,34,56,0.9)',
};

const isProperty = (s: { type: string }): s is PropertySlideData => s.type === 'property';

const OFFSETS = [0, 0.18, 0.5, 0.85, 1];

function ArcSvg({
  id,
  w,
  h,
  d: path,
  line,
  stops,
  blur,
  className,
}: {
  id: string;
  w: number;
  h: number;
  d: string;
  line: [number, number, number, number];
  stops: number[];
  blur?: number;
  className: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      fill="none"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1={line[0]}
          y1={line[1]}
          x2={line[2]}
          y2={line[3]}
        >
          {stops.map((o, i) => (
            <stop key={i} offset={OFFSETS[i]} stopColor={NAVY} stopOpacity={o} />
          ))}
        </linearGradient>
        {blur && (
          <filter id={`${id}-b`} x="-30%" y="-10%" width="160%" height="120%">
            <feGaussianBlur stdDeviation={blur} />
          </filter>
        )}
      </defs>
      {blur && <path d={path} fill={`url(#${id})`} filter={`url(#${id}-b)`} opacity="0.65" />}
      <path d={path} fill={`url(#${id})`} />
    </svg>
  );
}

const ARC_DESKTOP =
  'M560 -10 C700 40 790 260 730 470 C700 580 650 670 600 760 C634 668 682 574 712 466 C772 262 686 44 560 -10 Z';
const ARC_PHONE =
  'M270 -10 C350 40 410 260 385 470 C372 580 350 680 330 780 C346 684 362 582 372 466 C396 262 352 44 270 -10 Z';

function PropertyHeroSlide({ slides, active, slideMs = 5000, labels }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [brokenQr, setBrokenQr] = useState<string | null>(null);

  const current = slides[active];
  const slide = current && isProperty(current) ? current : null;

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

  const desktopBg = slide?.backgroundImage;
  const mobileBg = slide?.mobileBackgroundImage ?? desktopBg;

  const background = useMemo(() => {
    if (!desktopBg || !mobileBg) return null;
    const common = {
      alt: '',
      fill: true as const,
      sizes: '100vw',
      quality: 75,
      priority: true,
      className: 'object-cover object-center',
    };
    const { props: desktop } = getImageProps({ ...common, src: desktopBg });
    const {
      props: { srcSet: mobileSet, ...mobileProps },
    } = getImageProps({ ...common, src: mobileBg });
    return { desktopSet: desktop.srcSet, mobileSet, mobileProps };
  }, [desktopBg, mobileBg]);

  useEffect(() => {
    if (slides.length < 2) return;
    const next = slides[(active + 1) % slides.length];
    if (!next || !isProperty(next)) return;

    const t = setTimeout(() => {
      const warm = (p: { src: string; srcSet?: string; sizes?: string }) => {
        const img = new window.Image();
        img.decoding = 'async';
        if (p.sizes) img.sizes = p.sizes;
        if (p.srcSet) img.srcset = p.srcSet;
        img.src = p.src;
      };
      const desktop = window.matchMedia('(min-width: 1024px)').matches;

      warm(
        getImageProps({
          alt: '',
          src: next.buildingImage,
          width: 1200,
          height: 1300,
          sizes: BUILDING_SIZES,
        }).props,
      );
      warm(
        getImageProps({
          alt: '',
          src: desktop
            ? next.backgroundImage
            : (next.mobileBackgroundImage ?? next.backgroundImage),
          fill: true,
          sizes: '100vw',
          quality: 75,
        }).props,
      );
    }, 1200);

    return () => clearTimeout(t);
  }, [slides, active]);

  if (!slide || !background) return null;

  return (
    <div
      className={`${displayFont.variable} ${signatureFont.variable} ${sansFont.variable} @container absolute inset-0 overflow-hidden [--cap:8px] [--i:125] [--k:0.22cqw] lg:[--cap:99999px] lg:[--i:165] lg:[--k:0.105263cqw]`}
    >
      <picture className="absolute inset-0 z-0 block h-full w-full">
        <source media="(min-width: 1024px)" srcSet={background.desktopSet} />
        <source media="(max-width: 1023px)" srcSet={background.mobileSet} />
        <img {...background.mobileProps} alt="" />
      </picture>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-1"
        style={{
          background:
            'linear-gradient(90deg, rgba(16,24,39,0.28) 0%, rgba(16,24,39,0.08) 38%, rgba(16,24,39,0.02) 65%, rgba(16,24,39,0.16) 100%)',
        }}
      />

      <div key={active} className="absolute inset-0">
        <div aria-hidden className="hero-arc pointer-events-none absolute inset-0 z-3">
          <ArcSvg
            id={`${uid}-d`}
            w={1520}
            h={750}
            d={ARC_DESKTOP}
            line={[610, 750, 670, 0]}
            stops={[0, 0.3, 0.72, 0.38, 0]}
            blur={7}
            className="hidden lg:block"
          />
          <ArcSvg
            id={`${uid}-m`}
            w={400}
            h={767}
            d={ARC_PHONE}
            line={[330, 767, 290, 0]}
            stops={[0, 0.3, 0.68, 0.35, 0]}
            className="block lg:hidden"
          />
        </div>

        <div
          style={{
            background:
              'linear-gradient(90deg, rgba(255,249,237,0.08) 0%, rgba(255,249,237,0.40) 45%, rgba(255,249,237,0.10) 100%)',
          }}
          className="hero-band pointer-events-none absolute inset-x-0 top-[43%] z-4 h-[clamp(30px,8cqw,44px)] border-y border-[#FFF9ED]/45 lg:top-[70%] lg:h-[max(32px,3.2cqw)] lg:backdrop-blur-xs"
        >
          <div className="absolute inset-y-0 left-0 flex w-full items-center justify-center lg:left-[7.4%] lg:w-auto lg:justify-start">
            <span
              className="pl-[0.42em] text-[max(10px,3cqw)] font-semibold tracking-[0.42em] whitespace-nowrap uppercase lg:pl-0 lg:text-[max(10px,1.05cqw)] lg:tracking-[0.5em]"
              style={{ fontFamily: 'var(--font-property-sans)', color: NAVY }}
            >
              {slide.location}
            </span>
          </div>
        </div>

        <div className="hero-building pointer-events-none absolute inset-0 z-5">
          <div
            style={{ '--zoom-ms': `${slideMs}ms`, transformOrigin: '50% 100%' } as CSSProperties}
            className="hero-zoom absolute bottom-0 left-1/2 flex h-[64%] -translate-x-1/2 justify-center lg:right-[2.5%] lg:left-auto lg:h-[96%] lg:translate-x-0 lg:justify-end"
          >
            <Image
              src={slide.buildingImage}
              alt=""
              width={1200}
              height={1300}
              {...(active === 0 ? { priority: true } : { loading: 'eager' as const })}
              sizes={BUILDING_SIZES}
              draggable={false}
              className="h-full w-auto max-w-none object-contain select-none"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="absolute top-[9%] right-[4%] left-[6%] grid grid-cols-[auto_minmax(0,1fr)] items-baseline lg:top-[21%] lg:right-auto lg:left-[7.4%] lg:grid-cols-[auto_auto]">
            <p
              style={{
                ...d(0),
                fontFamily: 'var(--font-property-sans)',
                fontSize: u(17, 11),
                lineHeight: 1.2,
                letterSpacing: '0.04em',
                color: NAVY,
                marginBottom: u(6),
              }}
              className="hero-rise col-start-2 uppercase lg:whitespace-nowrap"
            >
              {lead && <span className="font-light">{lead} </span>}
              <span style={{ color: NAVY_DEEP, fontWeight: 700 }}>{tail}</span>
            </p>

            <span
              aria-hidden
              style={{
                ...d(1),
                fontFamily: 'var(--font-property-script)',
                fontSize: 'calc(var(--i) * var(--k))',
                lineHeight: 0,
                paddingRight: '0.18em',
                color: GOLD,
                textShadow: '0 8px 32px rgba(24,34,56,0.18)',
              }}
              className="hero-letter col-start-1 row-start-2"
            >
              {firstLetter}
            </span>

            <span
              className="col-start-2 row-start-2 block overflow-hidden lg:whitespace-nowrap"
              style={{ paddingBottom: u(7), paddingRight: u(10) }}
            >
              <h1
                aria-label={slide.title}
                style={{
                  ...d(2),
                  fontFamily: 'var(--font-property-display)',
                  fontSize: u(30, 20),
                  lineHeight: 1.05,
                  letterSpacing: '0.015em',
                  color: '#fff',
                  textTransform: 'uppercase',
                  textShadow: '0 3px 26px rgba(16,24,39,0.45)',
                }}
                className="hero-title text-balance"
              >
                <span aria-hidden>{restOfTitle}</span>
              </h1>
            </span>

            <div
              className="hero-rise col-start-2"
              style={{
                ...d(3),
                marginTop: u(6),
                width: u(54),
                height: u(2),
                background: `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT})`,
              }}
            />

            <div
              className="hero-rise col-span-2 flex flex-wrap items-center"
              style={{ ...d(4), marginTop: u(26), gap: u(10, 6) }}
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
            </div>
          </div>

          {slide.rera && (
            <div
              style={d(5)}
              className="hero-rise pointer-events-auto absolute right-[4%] bottom-[5%] flex items-center gap-2.5 rounded-md bg-[#FFF9ED]/85 px-2.5 py-1.5 text-[#182238] lg:right-auto lg:bottom-[7%] lg:left-[7.4%] lg:gap-[0.9cqw] lg:rounded-none lg:bg-transparent lg:p-0"
            >
              {slide.reraQr && slide.reraQr !== brokenQr && (
                <>
                  <Image
                    src={slide.reraQr}
                    alt={labels.reraQrAlt}
                    width={64}
                    height={64}
                    onError={() => setBrokenQr(slide.reraQr ?? null)}
                    className="h-9 w-9 lg:h-[max(42px,3.1cqw)] lg:w-[max(42px,3.1cqw)]"
                  />
                  <span aria-hidden className="h-9 w-px bg-[#182238]/45 lg:h-[max(42px,3.1cqw)]" />
                </>
              )}
              <div
                className="text-[9px] leading-[1.45] lg:text-[max(9.5px,0.78cqw)]"
                style={{ fontFamily: 'var(--font-property-sans)' }}
              >
                <p className="font-semibold">{labels.rera}</p>
                <p>{slide.rera}</p>
                {slide.reraUrl && <p>{slide.reraUrl}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(PropertyHeroSlide);
