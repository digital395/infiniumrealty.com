'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

/* The animation code is downloaded only when it is first rendered */
const HeroCanvas = dynamic(() => import('./canvas'), { ssr: false });

const EVENTS = ['pointerdown', 'pointermove', 'touchstart', 'scroll', 'keydown'] as const;

/* True after page load + 1.2s (5s on phones), or on the first interaction after load */
function useDeferredStart() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer = 0;

    const clear = () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', arm);
      EVENTS.forEach((e) => window.removeEventListener(e, start));
    };
    const start = () => {
      clear();
      setReady(true);
    };
    const arm = () => {
      const wide = window.matchMedia('(min-width: 768px)').matches;
      timer = window.setTimeout(start, wide ? 1200 : 5000);
      EVENTS.forEach((e) => window.addEventListener(e, start, { passive: true }));
    };

    if (document.readyState === 'complete') arm();
    else window.addEventListener('load', arm, { once: true });

    return clear;
  }, []);

  return ready;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeroProps {
  title: string;
  homeLabel: string;
  homeHref: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  eyebrow?: string;
  locationLabel?: string;
}

const LINK_CLASS = 'hover:text-brand-gold -my-1.5 py-1.5 transition-colors duration-300';

export default function Hero({ title, homeLabel, homeHref, breadcrumbs = [] }: HeroProps) {
  const showCanvas = useDeferredStart();

  return (
    <section className="motion-safe:[&>canvas]:animate-bp-fade bg-brand-navy relative flex min-h-80 w-full items-center overflow-hidden sm:min-h-90 md:min-h-100 lg:min-h-112 min-[120rem]:min-h-136 min-[160rem]:min-h-184">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[4%] h-96 w-96 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(201,169,110,0.2),transparent)] sm:h-136 sm:w-136 min-[120rem]:h-192 min-[120rem]:w-3xl min-[160rem]:h-256 min-[160rem]:w-5xl"
      />

      {showCanvas && <HeroCanvas />}

      <span
        aria-hidden="true"
        className="motion-safe:animate-bp-grow via-brand-gold absolute inset-y-0 left-0 w-px origin-top bg-linear-to-b from-transparent to-transparent min-[160rem]:w-0.5"
      />
      <div
        aria-hidden="true"
        className="via-brand-gold/70 absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent to-transparent min-[160rem]:h-0.5"
      />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 md:px-10 md:pt-32 md:pb-20 lg:pt-36 min-[120rem]:max-w-448 min-[120rem]:px-16 min-[120rem]:pt-44 min-[120rem]:pb-28 min-[160rem]:max-w-576 min-[160rem]:px-24 min-[160rem]:pt-60 min-[160rem]:pb-40">
        <div className="flex min-w-0 flex-col items-start text-left md:max-w-[52%]">
          <h1
            aria-label={title}
            className="max-w-full text-[clamp(32px,11vw,44px)] leading-[1.05] font-normal tracking-[-1.5px] wrap-anywhere text-white sm:text-[52px] md:text-[60px] lg:text-[68px] 2xl:text-[76px] min-[120rem]:text-[92px] min-[120rem]:tracking-[-2px] min-[160rem]:text-[124px] min-[160rem]:tracking-[-3px]"
          >
            {title.split(' ').map((word, i) => (
              <span
                key={`${word}-${i}`}
                aria-hidden="true"
                style={{ '--d': `${i * 0.08}s` } as CSSProperties}
                className="relative mr-[0.25em] inline-block max-w-full overflow-hidden pb-[0.12em] align-bottom"
              >
                <span className="motion-safe:animate-bp-word inline-block">{word}</span>
                <span className="motion-safe:animate-bp-wipe bg-brand-gold absolute inset-0 [transform:translateX(101%)]" />
              </span>
            ))}
          </h1>

          <nav aria-label="Breadcrumb" className="motion-safe:animate-bp-up pointer-events-auto mt-6 min-[120rem]:mt-9 min-[160rem]:mt-12">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium tracking-[0.18em] uppercase sm:text-[13px] 2xl:text-[14px] min-[120rem]:gap-x-4 min-[120rem]:text-[17px] min-[160rem]:gap-x-5 min-[160rem]:text-[23px]">
              <li>
                <Link href={homeHref} className={`${LINK_CLASS} font-bold text-white`}>
                  {homeLabel}
                </Link>
              </li>
              {breadcrumbs.map(({ label, href }, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <li
                    key={`${label}-${i}`}
                    className="flex min-w-0 items-center gap-3 min-[120rem]:gap-4 min-[160rem]:gap-5"
                  >
                    <span aria-hidden="true" className="text-brand-gold">
                      /
                    </span>
                    {href && !isLast ? (
                      <Link href={href} className={`${LINK_CLASS} text-white/80`}>
                        {label}
                      </Link>
                    ) : (
                      <span aria-current={isLast ? 'page' : undefined} className="text-brand-gold">
                        {label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
