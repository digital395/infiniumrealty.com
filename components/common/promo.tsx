'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Tag, X } from 'lucide-react';
import type { PromoOffer } from '@/types/promo';
import { promoOffers } from '@/data/promo';

type PromoOverlayProps = {
  offers?: PromoOffer[];
  openDelayMs?: number;
  rotateIntervalMs?: number;
};

type Mode = 'idle' | 'open' | 'collapsed';

const KEYFRAMES = `
@keyframes promo-sway{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
@keyframes promo-in{from{opacity:0;transform:translateY(12px) scale(.95)}}
`;

const corner =
  'fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-50 sm:bottom-5 sm:left-5 min-[120rem]:bottom-8 min-[120rem]:left-8 min-[160rem]:bottom-12 min-[160rem]:left-12';

/**
 * Circular text without SVG.
 * Same geometry as the original: 100-unit box, baseline radius 38, font-size 8.5,
 * weight 800, starts at 9 o'clock and runs clockwise around the full circle.
 * Each letter gets an angle proportional to its approximate bold glyph width,
 * so the text fills 360deg just like textLength="237" did.
 */
const RING_TEXT = 'ONGOING OFFERS • ONGOING OFFERS • ';
const GLYPH_W: Record<string, number> = {
  O: 0.8,
  N: 0.76,
  G: 0.78,
  I: 0.32,
  F: 0.6,
  E: 0.62,
  R: 0.7,
  S: 0.66,
  ' ': 0.28,
  '•': 0.4,
};

const RING_LETTERS = (() => {
  const chars = Array.from(RING_TEXT);
  const widths = chars.map((c) => GLYPH_W[c] ?? 0.7);
  const total = widths.reduce((a, b) => a + b, 0);
  let acc = 0;
  return chars.map((char, i) => {
    const center = acc + widths[i] / 2;
    acc += widths[i];
    // arm rotation 0 = 12 o'clock, so start at 9 o'clock (-90deg)
    return { char, angle: -90 + (center / total) * 360 };
  });
})();

export default function PromoOverlay({
  offers = promoOffers,
  openDelayMs = 1500,
  rotateIntervalMs = 5000,
}: PromoOverlayProps) {
  const [mode, setMode] = useState<Mode>('idle');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flipping, setFlipping] = useState(false);
  const flipTimer = useRef(0);
  const count = offers.length;

  // Mount only after the delay, so nothing (image, animations) competes with page load
  useEffect(() => {
    const id = window.setTimeout(() => setMode('open'), openDelayMs);
    return () => window.clearTimeout(id);
  }, [openDelayMs]);

  useEffect(() => () => window.clearTimeout(flipTimer.current), []);

  // Flip edge-on, swap the offer while invisible, flip back (one commit, one timer)
  const switchTo = useCallback((next: number) => {
    window.clearTimeout(flipTimer.current);
    setFlipping(true);
    flipTimer.current = window.setTimeout(() => {
      setIndex(next);
      setFlipping(false);
    }, 250);
  }, []);

  // Auto-rotate: one timeout per offer; collapse after the last one
  useEffect(() => {
    if (mode !== 'open' || paused || count <= 1) return;
    const id = window.setTimeout(() => {
      if (index === count - 1) setMode('collapsed');
      else switchTo(index + 1);
    }, rotateIntervalMs);
    return () => window.clearTimeout(id);
  }, [mode, paused, count, index, rotateIntervalMs, switchTo]);

  const offer = offers[index];
  if (mode === 'idle' || !offer) return null;

  if (mode === 'collapsed') {
    return (
      <>
        <style>{KEYFRAMES}</style>
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setMode('open');
          }}
          aria-label="View ongoing offers"
          className={`${corner} group focus-visible:ring-brand-gold/50 size-18 animate-[promo-in_.3s_ease-out] rounded-full outline-none focus-visible:ring-2 sm:size-21 2xl:size-24 min-[120rem]:size-28 min-[160rem]:size-40`}
        >
          <span className="absolute -inset-3 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,0.38),transparent)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="border-brand-gold/25 absolute inset-0 rounded-full border" />

          <span className="absolute inset-0 animate-[spin_6s_linear_infinite_reverse] motion-reduce:animate-none">
            <span className="bg-brand-gold text-brand-gold absolute top-0 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_8px_currentColor] min-[120rem]:size-2 min-[160rem]:size-3" />
          </span>

          {/* Rotating circular text (HTML letters, 1cqw = 1 unit of the old 100-unit viewBox) */}
          <span
            aria-hidden="true"
            className="text-brand-navy @container absolute inset-0.75 animate-[spin_16s_linear_infinite] group-hover:animate-[spin_6s_linear_infinite] motion-reduce:animate-none"
          >
            {RING_LETTERS.map(({ char, angle }, i) =>
              char === ' ' ? null : (
                <span
                  key={i}
                  className="absolute top-0 left-1/2 h-1/2 w-0 origin-bottom-left"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <span
                    className="absolute left-0 -translate-x-1/2 leading-none font-extrabold whitespace-pre"
                    style={{ top: '4.65cqw', fontSize: '8.5cqw' }}
                  >
                    {char}
                  </span>
                </span>
              ),
            )}
          </span>

          <span className="border-brand-gold/60 bg-background group-hover:border-brand-gold group-hover:bg-brand-gold absolute inset-[22%] flex items-center justify-center overflow-hidden rounded-full border shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-[transform,background-color,border-color] duration-300 group-hover:scale-110">
            <span className="absolute top-0 -left-8 h-full w-5 -skew-x-12 bg-white/25 opacity-0 transition-[left,opacity] duration-700 group-hover:left-[120%] group-hover:opacity-100" />
            <Tag
              strokeWidth={1.7}
              aria-hidden="true"
              className="text-brand-gold group-hover:text-background relative size-5 transition-colors duration-300 sm:size-6 min-[120rem]:size-8 min-[160rem]:size-12"
            />
          </span>
        </button>
      </>
    );
  }

  return (
    <>
      <style>{KEYFRAMES}</style>
      <aside
        aria-label="Promotion"
        className={`${corner} w-40 origin-bottom-left animate-[promo-in_.3s_ease-out] sm:w-48 2xl:w-52 min-[120rem]:w-64 min-[160rem]:w-80`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <button
          type="button"
          onClick={() => setMode('collapsed')}
          aria-label="Minimize promotion"
          className="bg-background text-brand-navy hover:border-brand-gold hover:bg-brand-gold hover:text-background focus:ring-brand-gold/30 absolute -top-1.5 -right-1.5 z-30 flex size-5.5 items-center justify-center rounded-full border border-white/40 shadow-md transition-[transform,background-color,color,border-color] duration-200 hover:scale-110 focus:ring-2 focus:outline-none sm:-top-2 sm:-right-2 sm:size-6 min-[120rem]:-top-3 min-[120rem]:-right-3 min-[120rem]:size-8 min-[160rem]:-top-4 min-[160rem]:-right-4 min-[160rem]:size-11"
        >
          <X
            strokeWidth={3}
            aria-hidden="true"
            className="size-3 sm:size-3.5 min-[120rem]:size-4 min-[160rem]:size-6"
          />
        </button>

        <div className="perspective-[700px] min-[160rem]:perspective-distant">
          <div
            className={`transition-[transform,opacity] duration-300 ease-out ${
              flipping
                ? 'transform-[rotateY(88deg)] opacity-0'
                : 'transform-[rotateY(0deg)] opacity-100'
            }`}
          >
            <div className="relative origin-top animate-[promo-sway_7s_ease-in-out_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
              <button
                type="button"
                onClick={() => count > 1 && switchTo((index + 1) % count)}
                aria-label="Show next offer"
                className="border-brand-gold/60 bg-background focus-visible:ring-brand-gold/40 absolute top-2 left-1/2 z-20 flex size-5 -translate-x-1/2 items-center justify-center rounded-full border shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-500 outline-none hover:rotate-180 focus-visible:ring-2 min-[120rem]:top-3 min-[120rem]:size-7 min-[160rem]:top-4 min-[160rem]:size-10"
              >
                <span className="bg-brand-gold border-brand-gold size-2 rounded-full border shadow-[0_0_8px_rgba(212,175,55,0.45)] min-[120rem]:size-3 min-[160rem]:size-4" />
              </button>

              <div className="shadow-brand-navy/15 bg-brand-gold/25 relative overflow-hidden rounded-xl p-px shadow-lg min-[120rem]:rounded-2xl min-[160rem]:rounded-3xl min-[160rem]:p-0.5">
                <span
                  aria-hidden="true"
                  className="text-brand-gold pointer-events-none absolute inset-0 m-auto h-[220%] w-[220%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_70%,currentColor_100%)] will-change-transform motion-reduce:animate-none"
                />

                <Link
                  href={offer.href}
                  className="group bg-background hover:bg-background relative block overflow-hidden rounded-[11px] text-center min-[120rem]:rounded-[15px] min-[160rem]:rounded-[22px]"
                >
                  <div className="to-brand-gold/5 pointer-events-none absolute inset-0 bg-linear-to-br from-white/30 via-transparent" />
                  <div className="pointer-events-none absolute inset-0.75 rounded-lg border border-white/25 min-[120rem]:inset-1 min-[120rem]:rounded-[11px] min-[160rem]:inset-1.5 min-[160rem]:rounded-2xl" />
                  <span className="pointer-events-none absolute top-0 -left-12 h-full w-8 -skew-x-12 bg-white/25 opacity-0 transition-[left,opacity] duration-700 group-hover:left-[130%] group-hover:opacity-100" />

                  <div className="relative px-2.5 pt-8 pb-2.5 sm:px-3 sm:pt-9 sm:pb-3 min-[120rem]:px-4 min-[120rem]:pt-12 min-[120rem]:pb-4 min-[160rem]:px-6 min-[160rem]:pt-16 min-[160rem]:pb-6">
                    <div className="flex items-center justify-center gap-1.5 min-[120rem]:gap-2 min-[160rem]:gap-3">
                      <span className="bg-brand-gold/50 h-px w-3 sm:w-4 min-[120rem]:w-6 min-[160rem]:w-8" />
                      <p className="font-secondary text-brand-gold text-[8px] font-bold tracking-[0.14em] uppercase sm:text-[9px] 2xl:text-[10px] min-[120rem]:text-[12px] min-[160rem]:text-[16px]">
                        Offer Ongoing
                      </p>
                      <span className="bg-brand-gold/50 h-px w-3 sm:w-4 min-[120rem]:w-6 min-[160rem]:w-8" />
                    </div>

                    <div className="relative mx-auto mt-1.5 h-17 w-full sm:mt-2 sm:h-20 2xl:h-24 min-[120rem]:mt-3 min-[120rem]:h-28 min-[160rem]:mt-4 min-[160rem]:h-40">
                      <Image
                        src={offer.imageSrc}
                        alt={offer.brand}
                        fill
                        quality={70}
                        className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        sizes="(min-width: 2560px) 320px, (min-width: 1920px) 256px, (min-width: 640px) 192px, 160px"
                      />
                    </div>

                    <h3 className="text-brand-navy mt-0.5 text-base leading-tight sm:text-lg 2xl:text-xl min-[120rem]:mt-1 min-[120rem]:text-2xl min-[160rem]:text-4xl">
                      {offer.brand}
                    </h3>

                    <p className="font-secondary text-brand-blue mt-0.5 text-[9px] leading-tight font-semibold sm:text-[10px] 2xl:text-[11px] min-[120rem]:mt-1 min-[120rem]:text-[13px] min-[160rem]:text-[18px]">
                      {offer.subtitle}
                    </p>

                    <div className="border-brand-gold/40 mt-2 border-t border-dashed min-[120rem]:mt-3 min-[160rem]:mt-5" />

                    <div className="font-secondary text-text-secondary mt-2 flex items-center justify-center gap-1 text-[8px] leading-tight font-medium sm:text-[9px] 2xl:text-[10px] min-[120rem]:mt-3 min-[120rem]:gap-1.5 min-[120rem]:text-[12px] min-[160rem]:mt-5 min-[160rem]:gap-2 min-[160rem]:text-[16px]">
                      <span className="relative inline-flex shrink-0">
                        <MapPin
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="text-brand-gold fill-brand-gold size-2.5 sm:size-3 min-[120rem]:size-4 min-[160rem]:size-5"
                        />
                        <span className="bg-background absolute top-[36%] left-1/2 size-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
                      </span>
                      <span className="truncate">{offer.location}</span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
