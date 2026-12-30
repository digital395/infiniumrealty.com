'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import type { awardsContent, Award } from '@/data/awards'; // types only

const chevron = { prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7' };

type AwardsShowcaseProps = {
  data: (typeof awardsContent)['showcase'];
  awards: Award[];
};

function Logo({ src, alt }: { src?: string; alt: string }) {
  if (!src) return null;
  return (
    <span className="relative block h-20 w-40 rounded-xl bg-white shadow-lg sm:h-24 sm:w-48">
      <Image src={src} alt={alt} fill sizes="192px" className="object-contain p-3" />
    </span>
  );
}

export default function AwardsShowcase({ data: text, awards }: AwardsShowcaseProps) {
  const [open, setOpen] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (!awards.length) return null;

  const current = awards[open] ?? awards[0];
  const step = (by: number) => setOpen((i) => (i + by + awards.length) % awards.length);
  const view = (i: number) => {
    setOpen(i);
    dialogRef.current?.showModal();
  };

  return (
    <section className="overflow-hidden bg-[radial-gradient(ellipse_at_top,#2a25a8_0%,#141160_45%,#0a0838_100%)] px-4 py-16 text-white md:py-24">
      <header className="mx-auto max-w-3xl text-center">
        <p className="text-sm tracking-[0.35em] text-[#e6c47a] uppercase">{text.eyebrow}</p>
        <h2 className="mt-4 text-4xl font-semibold sm:text-5xl lg:text-6xl">{text.heading}</h2>
        <span className="mx-auto mt-6 block h-px w-32 bg-linear-to-r from-transparent via-[#e6c47a] to-transparent" />
      </header>

      <div className="mx-auto mt-14 max-w-7xl space-y-20 md:mt-20 md:space-y-28">
        {awards.map((award, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={award.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              {/* Large award photo inside a gold frame */}
              <button
                type="button"
                onClick={() => view(i)}
                aria-label={text.viewAriaLabel.replace('{title}', award.title)}
                className={`group relative block w-full cursor-zoom-in rounded-3xl bg-linear-to-br from-[#f6e2a8] via-[#b8893b] to-[#f1d48f] p-1 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] transition duration-500 hover:-translate-y-2 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}
              >
                <span className="relative block aspect-568/455 overflow-hidden rounded-[1.3rem] bg-[#0d0a45]">
                  {award.image.src ? (
                    <Image
                      src={award.image.src}
                      alt={award.image.alt || award.title}
                      fill
                      sizes="(min-width:1280px) 720px, (min-width:1024px) 58vw, 95vw"
                      loading={i === 0 ? 'eager' : 'lazy'}
                      className="object-contain transition duration-700 group-hover:scale-105 motion-reduce:transform-none"
                    />
                  ) : (
                    <span className="flex h-full items-center justify-center text-white/50">
                      {text.imageFallback}
                    </span>
                  )}
                </span>
                <span className="absolute right-4 bottom-4 rounded-full bg-black/60 px-4 py-2 text-xs backdrop-blur sm:text-sm">
                  {text.viewButton}
                </span>
              </button>

              {/* Details */}
              <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
                <span
                  aria-hidden="true"
                  className="bg-linear-to-b from-[#f6e2a8] to-[#b8893b]/20 bg-clip-text text-7xl leading-none font-semibold text-transparent lg:text-8xl"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-3xl leading-tight font-semibold text-balance sm:text-4xl xl:text-5xl">
                  {award.title}
                </h3>
                <span className="mt-6 block h-1 w-20 rounded-full bg-[#e6c47a]" />
                {award.description && (
                  <p className="mt-6 max-w-md text-base leading-relaxed text-white/80">
                    {award.description}
                  </p>
                )}
                <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                  {award.logoTop && <Logo {...award.logoTop} />}
                  {award.logoBottom && <Logo {...award.logoBottom} />}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full-screen viewer (Esc or click outside to close) */}
      <dialog
        ref={dialogRef}
        aria-label={current.title}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
        className="m-auto w-[min(95vw,1200px)] max-w-none bg-transparent text-center text-white backdrop:bg-black/90"
      >
        <div className="relative h-[75dvh] w-full">
          {current.image.src && (
            <Image
              src={current.image.src}
              alt={current.image.alt || current.title}
              fill
              sizes="95vw"
              className="object-contain"
            />
          )}
        </div>
        <p className="mt-4 text-lg sm:text-2xl">{current.title}</p>
        <div className="mt-4 flex items-center justify-center gap-4">
          {(['prev', 'next'] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              aria-label={dir === 'prev' ? text.previousLabel : text.nextLabel}
              onClick={() => step(dir === 'prev' ? -1 : 1)}
              className={`grid size-12 cursor-pointer place-items-center rounded-full border border-white/30 hover:bg-white/15 ${dir === 'next' ? 'order-3' : ''}`}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d={chevron[dir]} fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          ))}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="order-2 cursor-pointer rounded-full bg-white px-8 py-3 font-semibold text-[#141160]"
          >
            {text.closeButton}
          </button>
        </div>
      </dialog>
    </section>
  );
}
