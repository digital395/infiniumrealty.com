'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { PromoOffer } from '@/types/promo';
import { promoOffers } from '@/data/promo';

type PromoOverlayProps = {
  offers?: PromoOffer[];
  openDelayMs?: number;
  rotateIntervalMs?: number;
};

/* Only one custom keyframe is needed; everything else uses Tailwind's `spin`. */
const keyframes = (
  <style>{`
    @keyframes promo-sway {
      0%, 100% { transform: rotate(-1.4deg); }
      50%      { transform: rotate(1.4deg); }
    }
  `}</style>
);

/* Shared corner position (respects phone notches / home bar) */
const corner =
  'fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-50 sm:bottom-5 sm:left-5 min-[120rem]:bottom-8 min-[120rem]:left-8 min-[160rem]:bottom-12 min-[160rem]:left-12';

export default function PromoOverlay({
  offers = promoOffers,
  openDelayMs = 1500,
  rotateIntervalMs = 5000,
}: PromoOverlayProps) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  const currentOffer = offers[currentIndex];

  // Track every timeout so nothing fires after unmount
  const timers = useRef<number[]>([]);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  }, []);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  // Flip the tag edge-on → change offer → flip back
  const switchTo = useCallback(
    (next: number) => {
      setAnimating(true);

      later(() => {
        setCurrentIndex(next);
        later(() => setAnimating(false), 80);
      }, 250);
    },
    [later],
  );

  // Open after initial delay
  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), openDelayMs);
    return () => window.clearTimeout(timer);
  }, [openDelayMs]);

  // Auto rotate
  useEffect(() => {
    if (!open || collapsed || paused || offers.length <= 1) return;

    const timer = window.setInterval(() => {
      // Last offer reached → collapse
      if (currentIndex === offers.length - 1) {
        window.clearInterval(timer);

        later(() => {
          setOpen(false);
          setCollapsed(true);
        }, 300);

        return;
      }

      switchTo(currentIndex + 1);
    }, rotateIntervalMs);

    return () => window.clearInterval(timer);
  }, [open, collapsed, paused, offers.length, rotateIntervalMs, currentIndex, switchTo, later]);

  if (!currentOffer) return null;

  /*
   * Collapsed launcher — a small medallion. "ONGOING OFFERS" runs around it in a
   * circle, and a gold light orbits the rim the other way.
   */
  if (collapsed) {
    return (
      <>
        {keyframes}
        <button
          type="button"
          onClick={() => {
            setCollapsed(false);
            setOpen(true);
            setCurrentIndex(0);
          }}
          aria-label="View ongoing offers"
          className={`${corner} group focus-visible:ring-brand-gold/50 size-18 rounded-full outline-none focus-visible:ring-2 sm:size-21 2xl:size-24 min-[120rem]:size-28 min-[160rem]:size-40`}
        >
          {/* Ambient glow (gradient, so no hard edge) */}
          <span className="absolute -inset-3 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.38),transparent)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Rim */}
          <span className="border-brand-gold/25 absolute inset-0 rounded-full border" />

          {/* Orbiting light (turns the opposite way to the text) */}
          <span className="absolute inset-0 animate-[spin_6s_linear_infinite_reverse] motion-reduce:animate-none">
            <span className="bg-brand-gold text-brand-gold absolute top-0 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_8px_currentColor] min-[120rem]:size-2 min-[160rem]:size-3" />
          </span>

          {/* Text running around the circle */}
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="absolute inset-0.75 animate-[spin_16s_linear_infinite] transition-transform group-hover:animate-[spin_6s_linear_infinite] motion-reduce:animate-none"
          >
            <defs>
              <path id="promo-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text
              className="fill-brand-navy"
              fontSize="8.5"
              fontWeight="800"
              textLength="237"
              lengthAdjust="spacing"
            >
              <textPath href="#promo-ring">ONGOING OFFERS • ONGOING OFFERS • </textPath>
            </text>
          </svg>

          {/* Centre disc */}
          <span className="border-brand-gold/60 bg-background/95 group-hover:border-brand-gold group-hover:bg-brand-gold absolute inset-[22%] flex items-center justify-center overflow-hidden rounded-full border shadow-[0_8px_24px_rgba(0,0,0,0.16)] backdrop-blur-xl transition-all duration-300 group-hover:scale-110">
            {/* Shine */}
            <span className="absolute top-0 -left-8 h-full w-5 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

            {/* Price-tag glyph */}
            <svg
              viewBox="0 0 24 24"
              className="text-brand-gold group-hover:text-background relative size-5 transition-colors duration-300 sm:size-6 min-[120rem]:size-8 min-[160rem]:size-12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9.57 3H5.25A2.25 2.25 0 0 0 3 5.25v4.32c0 .6.24 1.17.66 1.59l9.58 9.58c.7.7 1.78.87 2.6.33a18.1 18.1 0 0 0 5.23-5.22c.54-.83.37-1.91-.33-2.61L11.16 3.66A2.25 2.25 0 0 0 9.57 3Z" />
              <path d="M6 6h.01" />
            </svg>
          </span>
        </button>
      </>
    );
  }

  /*
   * Expanded promo — a hanging key tag. It sways gently from its eyelet, a gold
   * light travels around its edge, and each new offer flips in like a coin.
   * Tap the eyelet to flip to the next offer.
   */
  return (
    <>
      {keyframes}
      <div className={`${corner} flex flex-col items-start`}>
        <div
          className={`relative w-40 origin-bottom-left transition-all duration-300 ease-out sm:w-48 2xl:w-52 min-[120rem]:w-64 min-[160rem]:w-80 ${
            open
              ? 'pointer-events-auto visible translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none invisible translate-y-3 scale-95 opacity-0'
          }`}
          role="dialog"
          aria-label="Promotion"
          aria-hidden={!open}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setCollapsed(true);
            }}
            aria-label="Minimize promotion"
            className="bg-background/80 text-brand-navy hover:border-brand-gold hover:bg-brand-gold hover:text-background focus:ring-brand-gold/30 absolute -top-1.5 -right-1.5 z-30 flex size-5.5 items-center justify-center rounded-full border border-white/40 shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 focus:ring-2 focus:outline-none sm:-top-2 sm:-right-2 sm:size-6 min-[120rem]:-top-3 min-[120rem]:-right-3 min-[120rem]:size-8 min-[160rem]:-top-4 min-[160rem]:-right-4 min-[160rem]:size-11"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-3 sm:size-3.5 min-[120rem]:size-4 min-[160rem]:size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {/* Coin-flip between offers */}
          <div className="perspective-[700px] min-[160rem]:perspective-distant">
            <div
              className={`transition-[transform,opacity] duration-300 ease-out ${
                animating
                  ? 'transform-[rotateY(88deg)] opacity-0'
                  : 'transform-[rotateY(0deg)] opacity-100'
              }`}
            >
              {/* Sways from the eyelet; pauses while you point at it */}
              <div className="relative origin-top animate-[promo-sway_7s_ease-in-out_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
                {/* Eyelet — tap for the next offer */}
                <button
                  type="button"
                  onClick={() => {
                    if (offers.length > 1) switchTo((currentIndex + 1) % offers.length);
                  }}
                  aria-label="Show next offer"
                  className="border-brand-gold/60 bg-background focus-visible:ring-brand-gold/40 absolute top-2 left-1/2 z-20 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-500 outline-none hover:rotate-180 focus-visible:ring-2 min-[120rem]:top-3 min-[120rem]:size-7 min-[160rem]:top-4 min-[160rem]:size-10"
                >
                  <span className="bg-brand-gold border-brand-gold size-2 rounded-full border shadow-[0_0_8px_rgba(212,175,55,0.45)] min-[120rem]:size-3 min-[160rem]:size-4" />{' '}
                </button>

                {/* Edge light: a gold comet circles the tag */}
                <div className="shadow-brand-navy/15 bg-brand-gold/25 relative overflow-hidden rounded-xl p-px shadow-lg min-[120rem]:rounded-2xl min-[160rem]:rounded-3xl min-[160rem]:p-0.5">
                  <span
                    aria-hidden="true"
                    className="text-brand-gold pointer-events-none absolute inset-0 m-auto h-[220%] w-[220%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_70%,currentColor_100%)] motion-reduce:animate-none"
                  />

                  <Link
                    href={currentOffer.href}
                    className="group bg-background/95 hover:bg-background relative block overflow-hidden rounded-[11px] text-center backdrop-blur-xl transition-colors duration-200 min-[120rem]:rounded-[15px] min-[160rem]:rounded-[22px]"
                  >
                    {/* Glass highlight */}
                    <div className="to-brand-gold/5 pointer-events-none absolute inset-0 bg-linear-to-br from-white/30 via-transparent" />

                    {/* Inner border */}
                    <div className="pointer-events-none absolute inset-0.75 rounded-lg border border-white/25 min-[120rem]:inset-1 min-[120rem]:rounded-[11px] min-[160rem]:inset-1.5 min-[160rem]:rounded-2xl" />

                    {/* Hover shine */}
                    <span className="pointer-events-none absolute top-0 -left-12 h-full w-8 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />

                    <div className="relative px-2.5 pt-8 pb-2.5 sm:px-3 sm:pt-9 sm:pb-3 min-[120rem]:px-4 min-[120rem]:pt-12 min-[120rem]:pb-4 min-[160rem]:px-6 min-[160rem]:pt-16 min-[160rem]:pb-6">
                      {/* Label with flanking rules */}
                      <div className="flex items-center justify-center gap-1.5 min-[120rem]:gap-2 min-[160rem]:gap-3">
                        <span className="bg-brand-gold/50 h-px w-3 sm:w-4 min-[120rem]:w-6 min-[160rem]:w-8" />
                        <p className="font-secondary text-brand-gold text-[8px] font-bold tracking-[0.14em] uppercase sm:text-[9px] 2xl:text-[10px] min-[120rem]:text-[12px] min-[160rem]:text-[16px]">
                          Offer Ongoing
                        </p>
                        <span className="bg-brand-gold/50 h-px w-3 sm:w-4 min-[120rem]:w-6 min-[160rem]:w-8" />
                      </div>

                      <div className="relative mx-auto mt-1.5 h-17 w-full sm:mt-2 sm:h-20 2xl:h-24 min-[120rem]:mt-3 min-[120rem]:h-28 min-[160rem]:mt-4 min-[160rem]:h-40">
                        <Image
                          src={currentOffer.imageSrc}
                          alt={currentOffer.brand}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          sizes="(min-width: 2560px) 320px, (min-width: 1920px) 256px, (min-width: 640px) 192px, 160px"
                        />
                      </div>

                      <h3 className="text-brand-navy mt-0.5 text-base leading-tight sm:text-lg 2xl:text-xl min-[120rem]:mt-1 min-[120rem]:text-2xl min-[160rem]:text-4xl">
                        {currentOffer.brand}
                      </h3>

                      <p className="font-secondary text-brand-blue mt-0.5 text-[9px] leading-tight font-semibold sm:text-[10px] 2xl:text-[11px] min-[120rem]:mt-1 min-[120rem]:text-[13px] min-[160rem]:text-[18px]">
                        {currentOffer.subtitle}
                      </p>

                      {/* Tear-off line */}
                      <div className="border-brand-gold/40 mt-2 border-t border-dashed min-[120rem]:mt-3 min-[160rem]:mt-5" />

                      <div className="font-secondary text-text-secondary mt-2 flex items-center justify-center gap-1 text-[8px] leading-tight font-medium sm:text-[9px] 2xl:text-[10px] min-[120rem]:mt-3 min-[120rem]:gap-1.5 min-[120rem]:text-[12px] min-[160rem]:mt-5 min-[160rem]:gap-2 min-[160rem]:text-[16px]">
                        <svg
                          viewBox="0 0 24 24"
                          className="text-brand-gold size-2.5 shrink-0 sm:size-3 min-[120rem]:size-4 min-[160rem]:size-5"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                        </svg>

                        <span className="truncate">{currentOffer.location}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
