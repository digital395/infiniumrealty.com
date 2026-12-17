'use client';

import Image from 'next/image';
import Link from 'next/link';
import { memo, useEffect, useId, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import {
  FaChevronDown,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { footerData, type FooterLink } from '@/data/footer';

const ICONS: Record<string, IconType> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  x: FaXTwitter,
  twitter: FaXTwitter,
};

const FOOTER_CSS = `
@keyframes ft-blob-a{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(70px,50px,0) scale(1.12)}}
@keyframes ft-blob-b{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(-60px,-50px,0) scale(1.1)}}
@keyframes ft-float{0%,100%{transform:translate3d(0,0,0);opacity:var(--o0)}50%{transform:translate3d(var(--x),var(--y),0);opacity:.35}}
@keyframes ft-shimmer{0%{transform:translate3d(-100%,0,0)}75%,100%{transform:translate3d(300%,0,0)}}

.ft-root{contain:paint}
.ft-blob-a{animation:ft-blob-a 20s ease-in-out infinite}
.ft-blob-b{animation:ft-blob-b 24s ease-in-out infinite}
.ft-p{animation:ft-float var(--dur) ease-in-out var(--delay) infinite}
.ft-shimmer{animation:ft-shimmer 6s linear infinite}

/* Looping animations run only while the footer is near the viewport */
.ft-root[data-inview="false"] :is(.ft-blob-a,.ft-blob-b,.ft-p,.ft-shimmer){animation-play-state:paused}
.ft-root[data-inview="true"] :is(.ft-blob-a,.ft-blob-b,.ft-p,.ft-shimmer){will-change:transform}

/* One-time reveal (opacity + transform only) */
.ft-reveal{opacity:0;transform:translate3d(0,14px,0);transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1);transition-delay:calc(var(--i,0)*70ms)}
.ft-root[data-seen="true"] .ft-reveal{opacity:1;transform:none}
.ft-divider{transform:scaleX(0);transform-origin:left;transition:transform .9s cubic-bezier(.22,1,.36,1) .1s}
.ft-root[data-seen="true"] .ft-divider{transform:scaleX(1)}

@media (prefers-reduced-motion:reduce){
  .ft-blob-a,.ft-blob-b,.ft-p,.ft-shimmer{animation:none!important}
  .ft-reveal,.ft-divider{opacity:1!important;transform:none!important;transition:none!important}
}
`;

/** Computed once, not per render. 12 particles, no box-shadow. */
const PARTICLES = Array.from({ length: 12 }, (_, i) => {
  const size = 1.5 + (i % 3) * 0.7;
  const dir = i % 2 === 0 ? 1 : -1;
  return {
    key: i,
    style: {
      left: `${(i * 37) % 100}%`,
      top: `${(i * 61) % 100}%`,
      width: size,
      height: size,
      '--o0': 0.14 + (i % 3) * 0.04,
      '--x': `${dir * (15 + (i % 4) * 8)}px`,
      '--y': `${-(35 + (i % 5) * 10)}px`,
      '--dur': `${10 + (i % 7) * 2}s`,
      '--delay': `${-(i % 9) * 1.2}s`,
    } as React.CSSProperties,
  };
});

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

/** Standard react-icons glyph in a fixed-size circle. CSS-only hover. */
const SocialButton = memo(function SocialButton({
  href,
  name,
  icon,
}: {
  href: string;
  name: string;
  icon: string;
}) {
  const Icon = ICONS[icon.toLowerCase()];
  if (!Icon) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      className="group relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white/5 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#e2c98e] active:scale-90 min-[120rem]:size-14 min-[160rem]:size-18"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-full rounded-full bg-[#e2c98e] transition-transform duration-300 ease-out group-hover:translate-y-0"
      />
      <Icon
        aria-hidden="true"
        className="relative size-4.5 text-[#e8e5df] transition-colors duration-300 group-hover:text-[#171d4b] min-[120rem]:size-6 min-[160rem]:size-8"
      />
    </a>
  );
});

function Chevron({ open }: { open: boolean }) {
  return (
    <FaChevronDown
      aria-hidden="true"
      className={`size-3 shrink-0 transition-transform duration-300 min-[120rem]:size-4 min-[160rem]:size-5 ${
        open ? 'rotate-180' : ''
      }`}
    />
  );
}

const BackgroundLayers = memo(function BackgroundLayers() {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src={footerData.backgroundImage}
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#111735]/80" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="ft-blob-a absolute -top-6 -left-40 h-104 w-104 bg-[radial-gradient(closest-side,rgba(201,169,110,0.14),transparent)] min-[120rem]:h-160 min-[120rem]:w-160" />
        <div className="ft-blob-b absolute top-1/4 -right-48 h-128 w-lg bg-[radial-gradient(closest-side,rgba(109,123,199,0.14),transparent)] min-[120rem]:h-192 min-[120rem]:w-3xl" />
        {PARTICLES.map((p) => (
          <span key={p.key} className="ft-p absolute rounded-full bg-[#e2c98e]" style={p.style} />
        ))}
      </div>
    </>
  );
});

/* ------------------------------------------------------------------ */

export default function Footer() {
  const uid = useId();
  const rootRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  /* One observer: reveals content once, pauses animations when off-screen.
     Writes to the DOM directly, so scrolling never re-renders React. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.seen = 'true';
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.inview = entry.isIntersecting ? 'true' : 'false';
        if (entry.isIntersecting) el.dataset.seen = 'true';
      },
      { rootMargin: '150px 0px', threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rows = footerData.seoRows;

  return (
    <footer
      ref={rootRef}
      data-inview="false"
      data-seen="false"
      className="ft-root relative isolate w-full overflow-hidden bg-[#171d4b] text-white"
    >
      <style>{FOOTER_CSS}</style>
      <BackgroundLayers />

      {/* Top gold line + shimmer */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px overflow-hidden bg-[#c9a96e]/25"
      >
        <span className="ft-shimmer absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(90deg,transparent,#f1deaa,transparent)]" />
      </div>

      <div className="mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:px-[3.5%] lg:py-8 lg:pb-14 min-[120rem]:max-w-[112rem] min-[120rem]:py-12 min-[160rem]:max-w-[144rem] min-[160rem]:py-16">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="ft-reveal" style={{ '--i': 0 } as React.CSSProperties}>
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
          </div>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'auto'
                  : 'smooth',
              })
            }
            style={{ '--i': 1 } as React.CSSProperties}
            className="ft-reveal group inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-[10.5px] tracking-widest text-[#d0d0d5] uppercase transition-colors duration-300 hover:border-[#e2c98e] hover:text-[#e2c98e] 2xl:text-[12px] min-[120rem]:px-5 min-[120rem]:py-2.5 min-[120rem]:text-[14px] min-[160rem]:px-7 min-[160rem]:py-3.5 min-[160rem]:text-[18px]"
          >
            Back to top
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </button>
        </div>

        {/* Divider */}
        <div
          aria-hidden="true"
          className="ft-divider mt-5 h-px w-full bg-[linear-gradient(90deg,#c9a96e,rgba(255,255,255,0.18)_40%,transparent)] min-[120rem]:mt-7"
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

          {/* CSS-only accordion: grid rows 0fr -> 1fr, `invisible` removes it from tab order */}
          <div
            id={`${uid}-panel`}
            className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="mt-6 grid grid-cols-1 gap-3 min-[30rem]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 min-[120rem]:mt-8 min-[120rem]:gap-6 min-[160rem]:gap-8">
                {rows.flatMap((row) =>
                  row.columns.map((column) => (
                    <div
                      key={column.title}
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
                    </div>
                  )),
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Contact + Social */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8 min-[120rem]:mt-10 min-[120rem]:gap-12">
          <div className="ft-reveal min-w-0" style={{ '--i': 0 } as React.CSSProperties}>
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
          </div>

          <div
            className="ft-reveal flex min-w-0 flex-col gap-3 lg:items-end"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            <span className="text-[10.5px] tracking-[0.14em] text-[#aeb1c0] uppercase 2xl:text-[12px] min-[120rem]:text-[14px] min-[160rem]:text-[18px]">
              Follow us
            </span>
            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end min-[120rem]:gap-4">
              {footerData.socialLinks.map((social) => (
                <SocialButton key={social.name} {...social} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="ft-reveal mt-7 border-t border-white/15 pt-4 min-[120rem]:mt-10 min-[120rem]:pt-6"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          <div className="flex flex-col items-center justify-center gap-0 text-center sm:flex-row">
            <p className="text-[10px] tracking-[0.06em] text-[#a3a6b4] sm:text-[10.5px] 2xl:text-[12px] min-[120rem]:text-[14px] min-[160rem]:text-[18px]">
              {footerData.copyright}
            </p>
            <p className="text-[10px] tracking-[0.06em] text-[#a3a6b4] sm:text-[10.5px] 2xl:text-[12px] min-[120rem]:text-[14px] min-[160rem]:text-[18px]">
              Designed &amp; Developed by{' '}
              <a
                href="https://blackcoffeebrands.co.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#e2c98e] transition-colors duration-300 hover:text-white"
              >
                BlackCoffeeBrands
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
