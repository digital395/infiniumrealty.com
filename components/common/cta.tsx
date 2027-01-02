'use client';

import Link from 'next/link';
import {
  memo,
  useEffect,
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react';
import ContactForm from './enquiry';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

type ContactDetail = {
  readonly id: number;
  readonly icon: 'location' | 'email' | 'phone';
  readonly title: string;
  readonly lines?: readonly string[];
  readonly value?: string;
  readonly href?: string;
};

type ContactSectionProps = {
  data: {
    readonly eyebrow: string;
    readonly heading: { readonly lineOne: string };
    readonly description: string;
    readonly details: readonly ContactDetail[];
    readonly form: { readonly eyebrow: string };
  };
};

const OFFICE_EMAIL = 'sales@infiniumrealty.com';

const LOCATION_DETAIL: ContactDetail = {
  id: 1,
  icon: 'location',
  title: 'Location',
  lines: [
    'INFINIUM Corporate Office',
    'No. 1733/1, 2nd Floor, Trichy Rd,',
    'Olympus, Ramanathapuram,',
    'Coimbatore - 641 045',
  ],
};
const EMAIL_DETAIL: ContactDetail = {
  id: 2,
  icon: 'email',
  title: 'Email',
  value: OFFICE_EMAIL,
  href: `mailto:${OFFICE_EMAIL}`,
};
const PHONE_DETAIL: ContactDetail = {
  id: 3,
  icon: 'phone',
  title: 'Call',
  value: '+91-97870-10000',
  href: 'tel:+919787010000',
};

/* All motion is CSS. [data-seen] plays the entrance once; [data-live] runs the loops only on screen. */
const CSS = `
@media (prefers-reduced-motion:no-preference){
  [data-reveal]:not([data-seen]) :is(.cs-item,.cs-line,.cs-card,.cs-divider),.cs-form:not([data-seen]){opacity:0}
  [data-reveal]:not([data-seen]) .cs-grow,.cs-form:not([data-seen]) .cs-hairline{scale:0 1}
  [data-seen] .cs-item{animation:cs-item .75s cubic-bezier(.22,1,.36,1) var(--d) backwards}
  [data-seen] .cs-line{animation:cs-line 1s cubic-bezier(.16,1,.3,1) var(--d) backwards}
  [data-seen] .cs-card{animation:cs-card .75s cubic-bezier(.16,1,.3,1) var(--d) backwards}
  [data-seen] .cs-grow{animation:cs-grow .9s cubic-bezier(.22,1,.36,1) var(--d) backwards}
  [data-seen] .cs-divider{animation:cs-divider 1.2s cubic-bezier(.22,1,.36,1) var(--d) backwards}
  .cs-form[data-seen]{animation:cs-form 1s cubic-bezier(.16,1,.3,1) .1s backwards}
  .cs-form[data-seen] .cs-hairline{animation:cs-grow 1.4s cubic-bezier(.22,1,.36,1) .4s backwards}
  .cs-gold{animation:cs-gold 14s ease-in-out infinite}
  .cs-blue{animation:cs-blue 17s ease-in-out infinite}
  .cs-navy{animation:cs-navy 15s ease-in-out infinite}
  .cs-ring{animation:cs-ring 90s linear infinite}
  .cs-shine{animation:cs-shine var(--t) linear infinite}
  .cs-sheen{animation:cs-sheen 9s ease-in-out infinite}
  .cs-gold,.cs-blue,.cs-navy,.cs-ring,.cs-sheen,.cs-shine{will-change:transform}
  .cs-loop{animation-play-state:paused}
  [data-live] .cs-loop{animation-play-state:running}
}
.cs-cta-sheen{animation:cs-cta-sheen 5.2s ease-in-out infinite}
.cs-pulse{animation:cs-pulse 2.2s cubic-bezier(0,0,.58,1) infinite}
@keyframes cs-item{from{opacity:0;translate:0 16px}}
@keyframes cs-line{from{opacity:0;translate:0 110%}}
@keyframes cs-card{from{opacity:0;translate:0 14px;scale:.97}}
@keyframes cs-grow{from{scale:0 1}}
@keyframes cs-divider{from{opacity:0;scale:0 1}}
@keyframes cs-form{from{opacity:0;translate:40px}}
@keyframes cs-gold{50%{translate:70px 40px}}
@keyframes cs-blue{50%{translate:-60px -30px}}
@keyframes cs-navy{50%{translate:30px -24px}}
@keyframes cs-ring{to{rotate:360deg}}
@keyframes cs-shine{from{background-position:120% 50%}to{background-position:-120% 50%}}
@keyframes cs-sheen{33.333%,to{translate:620%}}
@keyframes cs-cta-sheen{42.308%,to{translate:620%}}
@keyframes cs-pulse{from{scale:1;opacity:.7}to{scale:1.7;opacity:0}}
`;

/* Entrance delay in seconds */
const delay = (d: number) => ({ '--d': `${d}s` }) as CSSProperties;

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

const GLASS_BASE_STYLE = {
  ...clip,
  backgroundImage:
    'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(215,225,243,0.92) 40%, rgba(150,168,205,0.7) 100%)',
  filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.5)) drop-shadow(0 10px 20px rgba(0,0,0,0.35))',
} as const;

const GLASS_SHINE_STYLE = {
  ...clip,
  backgroundImage:
    'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(212,175,55,0.15) 43%, rgba(212,175,55,0.95) 48%, rgba(255,230,150,1) 50%, rgba(212,175,55,0.85) 52%, rgba(212,175,55,0.15) 57%, transparent 62%, transparent 100%)',
  backgroundSize: '280% 100%',
  backgroundRepeat: 'no-repeat',
} as const;

function GlassText({ children, duration }: { children: ReactNode; duration: number }) {
  return (
    <span className="relative isolate inline-block">
      <span className="relative inline-block" style={GLASS_BASE_STYLE}>
        {children}
      </span>
      <span
        aria-hidden
        className="cs-shine cs-loop pointer-events-none absolute inset-0 inline-block motion-reduce:hidden"
        style={{ ...GLASS_SHINE_STYLE, '--t': `${duration}s` } as CSSProperties}
      >
        {children}
      </span>
    </span>
  );
}

export const PrimaryCta = memo(function PrimaryCta({
  href,
  children,
  reduce,
}: {
  href: string;
  children: ReactNode;
  reduce: boolean;
}) {
  return (
    <>
      {/* own copy of the CSS, so this export also works outside the section */}
      <style>{CSS}</style>
      <Link
        href={href}
        className="group bg-brand-gold text-brand-navy relative inline-flex items-center gap-2.5 overflow-hidden rounded-full py-1.5 pr-1.5 pl-5 text-[13px] font-semibold tracking-[0.02em] shadow-[0_14px_40px_-12px_rgba(212,175,55,0.6)] transition-shadow duration-500 hover:shadow-[0_18px_50px_-10px_rgba(212,175,55,0.9)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[14px] min-[120rem]:gap-4 min-[120rem]:py-2 min-[120rem]:pr-2 min-[120rem]:pl-8 min-[120rem]:text-[18px] min-[160rem]:py-3 min-[160rem]:pr-3 min-[160rem]:pl-11 min-[160rem]:text-[24px]"
      >
        {!reduce && (
          <span
            aria-hidden
            className="cs-cta-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-linear-to-r from-transparent via-white/70 to-transparent"
          />
        )}
        <span className="relative">{children}</span>
        <span className="bg-brand-navy text-brand-gold relative grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 min-[120rem]:h-12 min-[120rem]:w-12 min-[160rem]:h-16 min-[160rem]:w-16">
          {!reduce && (
            <span
              aria-hidden
              className="cs-pulse border-brand-navy/60 absolute inset-0 rounded-full border"
            />
          )}
          <ArrowUpRight
            strokeWidth={1.8}
            className="h-4 w-4 min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7"
          />
        </span>
      </Link>
    </>
  );
});

export const GhostCta = memo(function GhostCta({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group hover:border-brand-gold/60 relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/25 bg-white/15 px-5 py-2.75 text-[13px] font-medium tracking-[0.02em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_26px_rgba(0,0,0,0.25)] transition-colors duration-500 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[14px] min-[120rem]:px-8 min-[120rem]:py-4 min-[120rem]:text-[18px] min-[160rem]:px-11 min-[160rem]:py-6 min-[160rem]:text-[24px]"
    >
      <span className="relative">{children}</span>
      <ArrowUpRight className="relative h-3.75 w-3.75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7" />
    </Link>
  );
});

const ICONS = { location: MapPin, email: Mail, phone: Phone } as const;

/* Cursor spotlight: two CSS variables, no React render and no animation library */
const moveSpotlight = (e: MouseEvent<HTMLDivElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

/* Move it away on leave, so it vanishes at once as before */
const resetSpotlight = (e: MouseEvent<HTMLDivElement>) => {
  e.currentTarget.style.removeProperty('--x');
  e.currentTarget.style.removeProperty('--y');
};

const DetailCard = memo(function DetailCard({ detail, d }: { detail: ContactDetail; d: number }) {
  const Icon = ICONS[detail.icon];

  return (
    <div
      onMouseMove={moveSpotlight}
      onMouseLeave={resetSpotlight}
      style={delay(d)}
      className="cs-card group hover:border-brand-gold/40 relative h-full overflow-hidden rounded-xl border border-white/12 bg-white/8 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_16px_32px_-20px_rgba(0,0,0,0.6)] transition-[transform,background-color,border-color] duration-500 hover:-translate-y-1 hover:bg-white/12 sm:p-4 min-[120rem]:rounded-2xl min-[120rem]:p-6 min-[160rem]:rounded-3xl min-[160rem]:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(200px_circle_at_var(--x,-300px)_var(--y,-300px),rgba(212,175,55,0.2),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:hidden"
      />
      <span
        aria-hidden
        className="via-brand-gold/70 absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent to-transparent opacity-50 transition-[left,right,opacity] duration-500 group-hover:inset-x-[4%] group-hover:opacity-100"
      />

      <div className="relative flex w-full items-start gap-3 min-[120rem]:gap-5 min-[160rem]:gap-7">
        <span className="text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-navy flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-[transform,background-color,color] duration-500 group-hover:scale-105 group-hover:rotate-[8deg] min-[120rem]:h-14 min-[120rem]:w-14 min-[120rem]:rounded-xl min-[160rem]:h-20 min-[160rem]:w-20 min-[160rem]:rounded-2xl">
          <Icon
            strokeWidth={1.5}
            className="h-4.25 w-4.25 min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8"
          />
        </span>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white sm:text-[15px] 2xl:text-[16px] min-[120rem]:text-[20px] min-[160rem]:text-[28px]">
            {detail.title}
          </h3>

          {detail.lines ? (
            <div className="mt-1 space-y-0.5 text-[13px] leading-[1.6] text-white/60 sm:text-[14px] 2xl:text-[15px] min-[120rem]:mt-2 min-[120rem]:text-[18px] min-[160rem]:text-[25px]">
              {detail.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ) : detail.value ? (
            <Link
              href={detail.href ?? '#'}
              className="hover:text-brand-gold focus-visible:ring-brand-gold/50 mt-1 inline-flex max-w-full items-center gap-1 text-[13px] leading-[1.6] text-white/60 transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none sm:text-[14px] 2xl:text-[15px] min-[120rem]:mt-2 min-[120rem]:gap-2 min-[120rem]:text-[18px] min-[160rem]:text-[25px]"
            >
              <span className="min-w-0 break-all">{detail.value}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7" />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
});

const DOT_PATTERN_STYLE = {
  backgroundImage: 'radial-gradient(circle, #ffffff 0.7px, transparent 0.8px)',
  backgroundSize: '22px 22px',
} as const;

export default function ContactSection({ data }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  /* Observers only toggle attributes, so scrolling never re-renders React */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const live = new IntersectionObserver(
      ([entry]) => section.toggleAttribute('data-live', entry.isIntersecting),
      { rootMargin: '150px 0px' },
    );
    live.observe(section);

    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
          const amount = Number(target.getAttribute('data-reveal'));
          if (!isIntersecting || intersectionRatio < amount - 0.005) return;
          target.setAttribute('data-seen', '');
          seen.unobserve(target);
        }),
      { threshold: [0.15, 0.18] },
    );
    section.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

    return () => {
      live.disconnect();
      seen.disconnect();
    };
  }, []);

  const words = data.heading.lineOne.split(' ');
  const mid = Math.ceil(words.length / 2);
  const lineOne = words.slice(0, mid).join(' ');
  const lineTwo = words.slice(mid).join(' ');

  return (
    <section
      ref={sectionRef}
      className="w-full px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-8 lg:py-16 min-[120rem]:px-12 min-[120rem]:py-24 min-[160rem]:px-16 min-[160rem]:py-32"
    >
      <style>{CSS}</style>

      <div className="relative mx-auto w-full max-w-335 min-[120rem]:max-w-[112rem] min-[160rem]:max-w-[144rem]">
        <div className="border-brand-navy/10 relative overflow-hidden rounded-3xl border bg-[#fbfaf8] shadow-[0_30px_90px_-30px_rgba(18,35,54,0.45)] sm:rounded-[28px] lg:rounded-4xl min-[120rem]:rounded-[44px] min-[160rem]:rounded-[60px]">
          <div className="relative grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* LEFT: dark panel */}
            <div
              data-reveal="0.18"
              className="bg-brand-navy relative isolate min-w-0 overflow-hidden px-5 py-7 contain-[layout_paint] sm:px-8 sm:py-9 md:px-10 md:py-10 lg:py-11 xl:px-12 xl:py-12 min-[120rem]:px-16 min-[120rem]:py-16 min-[160rem]:px-24 min-[160rem]:py-24"
            >
              <div
                aria-hidden
                className="cs-gold cs-loop pointer-events-none absolute -top-48 -left-40 -z-10 h-115 w-115 bg-[radial-gradient(closest-side,rgba(212,175,55,0.26),transparent)] sm:h-150 sm:w-150 min-[120rem]:h-215 min-[120rem]:w-215 min-[160rem]:h-290 min-[160rem]:w-290"
              />
              <div
                aria-hidden
                className="cs-blue cs-loop pointer-events-none absolute -right-40 -bottom-48 -z-10 h-115 w-115 bg-[radial-gradient(closest-side,rgba(74,111,181,0.34),transparent)] sm:h-150 sm:w-150 min-[120rem]:h-215 min-[120rem]:w-215 min-[160rem]:h-290 min-[160rem]:w-290"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
                style={DOT_PATTERN_STYLE}
              />

              {/* Rotating ring */}
              <svg
                aria-hidden
                viewBox="0 0 400 400"
                fill="none"
                stroke="#d4af37"
                strokeWidth="0.7"
                className="cs-ring cs-loop pointer-events-none absolute -top-24 -right-24 -z-10 h-65 w-65 opacity-[0.25] sm:h-85 sm:w-85 min-[120rem]:h-125 min-[120rem]:w-125 min-[160rem]:h-170 min-[160rem]:w-170"
              >
                <circle cx="200" cy="200" r="190" />
                <circle cx="200" cy="200" r="150" strokeDasharray="2 8" />
                <circle cx="200" cy="10" r="4" fill="#ffe696" stroke="none" />
              </svg>

              {/* Infinity watermark */}
              <svg
                aria-hidden
                viewBox="0 0 32 16"
                fill="none"
                className="pointer-events-none absolute -right-8 bottom-4 -z-10 w-60 opacity-[0.018] sm:w-105 min-[120rem]:w-150 min-[160rem]:w-205"
              >
                <path
                  d="M16 8c-2.6-3.4-5-5-7.6-5C5.4 3 3 5.2 3 8s2.4 5 5.4 5c2.6 0 5-1.6 7.6-5Zm0 0c2.6 3.4 5 5 7.6 5 3 0 5.4-2.2 5.4-5s-2.4-5-5.4-5C21 3 18.6 4.6 16 8Z"
                  stroke="#ffffff"
                  strokeWidth="0.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Eyebrow */}
              <div
                style={delay(0.05)}
                className="cs-item mb-3 flex items-center gap-3 sm:mb-4 min-[120rem]:mb-6 min-[120rem]:gap-5 min-[160rem]:mb-8 min-[160rem]:gap-7"
              >
                <span
                  style={delay(0.05)}
                  className="cs-grow bg-brand-gold h-px w-8 origin-left shadow-[0_0_10px_rgba(212,175,55,0.6)] min-[120rem]:w-12 min-[160rem]:w-16"
                />
                <span className="text-brand-gold text-[11px] font-semibold tracking-[0.24em] uppercase sm:text-[12px] 2xl:text-[13px] min-[120rem]:text-[16px] min-[160rem]:text-[22px]">
                  {data.eyebrow}
                </span>
              </div>

              <h2 className="font-primary text-[28px] leading-[1.08] font-normal tracking-[-0.03em] min-[30rem]:text-[32px] sm:text-[36px] lg:text-[38px] xl:text-[46px] 2xl:text-[52px] min-[120rem]:text-[68px] min-[160rem]:text-[92px]">
                <span className="block overflow-hidden pb-[0.1em]">
                  <span className="cs-line block" style={delay(0.14)}>
                    <GlassText duration={7}>{lineOne}</GlassText>
                  </span>
                </span>
                {lineTwo && (
                  <span className="block overflow-hidden pb-[0.14em]">
                    <span className="cs-line block" style={delay(0.23)}>
                      <GlassText duration={5.2}>
                        <span className="italic">{lineTwo}</span>
                      </GlassText>
                    </span>
                  </span>
                )}
              </h2>

              <p
                style={delay(0.32)}
                className="cs-item mt-3 max-w-lg text-[14px] leading-[1.7] text-white/65 sm:mt-4 sm:text-[15px] 2xl:text-[16px] min-[120rem]:mt-6 min-[120rem]:max-w-2xl min-[120rem]:text-[20px] min-[160rem]:mt-9 min-[160rem]:max-w-4xl min-[160rem]:text-[27px]"
              >
                {data.description}
              </p>

              <span
                style={delay(0.41)}
                className="cs-divider from-brand-gold/60 mt-6 block h-px w-full origin-left bg-linear-to-r via-white/15 to-transparent sm:mt-7 min-[120rem]:mt-10 min-[160rem]:mt-14"
              />

              {/* Contact details: location left, email + call right */}
              <div className="mt-5 flex w-full flex-col gap-3 sm:mt-6 sm:flex-row sm:items-stretch min-[120rem]:mt-9 min-[120rem]:gap-5 min-[160rem]:mt-12 min-[160rem]:gap-7">
                <div className="w-full min-w-0 sm:flex-[1.4]">
                  <DetailCard detail={LOCATION_DETAIL} d={0.55} />
                </div>
                <div className="flex w-full min-w-0 flex-col gap-3 sm:flex-[1.5] min-[120rem]:gap-5 min-[160rem]:gap-7">
                  <div className="flex-1">
                    <DetailCard detail={EMAIL_DETAIL} d={0.64} />
                  </div>
                  <div className="flex-1">
                    <DetailCard detail={PHONE_DETAIL} d={0.73} />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: glass form */}
            <div
              data-reveal="0.15"
              className="cs-form relative isolate flex min-w-0 flex-col justify-center overflow-hidden px-4 py-6 contain-[layout_paint] sm:px-6 sm:py-8 md:px-8 md:py-9 lg:px-6 lg:py-10 xl:px-9 xl:py-11 min-[120rem]:px-14 min-[120rem]:py-16 min-[160rem]:px-20 min-[160rem]:py-24"
            >
              <div
                aria-hidden
                className="cs-navy cs-loop pointer-events-none absolute -bottom-40 -left-40 -z-10 h-115 w-115 bg-[radial-gradient(closest-side,rgba(23,29,75,0.13),transparent)] min-[120rem]:h-170 min-[120rem]:w-170 min-[160rem]:h-225 min-[160rem]:w-225"
              />
              <span
                aria-hidden
                className="cs-hairline via-brand-gold absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent to-transparent"
              />
              <span
                aria-hidden
                className="cs-sheen cs-loop pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 bg-linear-to-r from-transparent via-white/60 to-transparent motion-reduce:hidden"
              />

              {/* Live dot */}
              <span
                aria-hidden
                className="absolute top-5 right-5 flex h-2.5 w-2.5 sm:top-6 sm:right-6 min-[120rem]:top-10 min-[120rem]:right-10 min-[120rem]:h-3.5 min-[120rem]:w-3.5 min-[160rem]:top-14 min-[160rem]:right-14 min-[160rem]:h-5 min-[160rem]:w-5"
              >
                <span className="cs-loop bg-brand-gold absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 motion-reduce:hidden" />
                <span className="bg-brand-gold relative inline-flex h-full w-full rounded-full shadow-[0_0_10px_2px_rgba(212,175,55,0.6)]" />
              </span>

              <div className="relative mb-4 flex items-center gap-3 sm:mb-5 min-[120rem]:mb-8 min-[120rem]:gap-5 min-[160rem]:mb-12 min-[160rem]:gap-7">
                <span className="bg-brand-gold h-px w-7 sm:w-9 min-[120rem]:w-12 min-[160rem]:w-16" />
                <span className="text-brand-gold text-[11px] font-semibold tracking-[0.22em] uppercase sm:text-[12px] 2xl:text-[13px] min-[120rem]:text-[16px] min-[160rem]:text-[22px]">
                  {data.form.eyebrow}
                </span>
              </div>

              <div className="relative">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
