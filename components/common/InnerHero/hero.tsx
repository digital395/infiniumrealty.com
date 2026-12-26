'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';

/* Canvas is loaded after hydration, so it never blocks the heading's first paint */
const HeroCanvas = dynamic(() => import('./canvas'), { ssr: false });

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

/* CSS only: intro runs on first paint, before hydration. No zoom. */
const HERO_CSS = `
.bp-bar{transform:translateX(101%)}
@media (prefers-reduced-motion:no-preference){
  .bp-word{animation:bp-show 1ms linear backwards;animation-delay:calc(var(--d) + .4s)}
  .bp-bar{animation:bp-wipe .8s cubic-bezier(.42,0,.58,1) var(--d) backwards;will-change:transform}
  .bp-rule{animation:bp-grow 1s cubic-bezier(.22,1,.36,1) .1s backwards}
  .bp-nav{animation:bp-up .7s cubic-bezier(.42,0,.58,1) 1.1s backwards}
}
@keyframes bp-show{from{opacity:0}}
@keyframes bp-wipe{0%{transform:translateX(-101%)}50%{transform:translateX(0)}100%{transform:translateX(101%)}}
@keyframes bp-grow{from{transform:scaleY(0)}}
@keyframes bp-up{from{opacity:0;transform:translateY(12px)}}
`;

export default function Hero({ title, homeLabel, homeHref, breadcrumbs = [] }: HeroProps) {
  return (
    <section className="bg-brand-navy relative flex min-h-80 w-full items-center overflow-hidden sm:min-h-90 md:min-h-100 lg:min-h-112 min-[120rem]:min-h-136 min-[160rem]:min-h-184">
      <style>{HERO_CSS}</style>

      {/* Radial gradient instead of a 120px blur filter (much cheaper to composite) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[4%] h-96 w-96 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(201,169,110,0.2),transparent)] sm:h-136 sm:w-136 min-[120rem]:h-192 min-[120rem]:w-3xl min-[160rem]:h-256 min-[160rem]:w-5xl"
      />

      <HeroCanvas />

      <span
        aria-hidden="true"
        className="bp-rule via-brand-gold absolute top-0 bottom-0 left-0 w-px origin-top bg-linear-to-b from-transparent to-transparent min-[160rem]:w-0.5"
      />
      <div
        aria-hidden="true"
        className="via-brand-gold/70 absolute right-0 bottom-0 left-0 h-px bg-linear-to-r from-transparent to-transparent min-[160rem]:h-0.5"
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
                style={{ '--d': `${0.25 + i * 0.14}s` } as React.CSSProperties}
                className="relative mr-[0.25em] inline-block max-w-full overflow-hidden pb-[0.12em] align-bottom"
              >
                <span className="bp-word inline-block">{word}</span>
                <span className="bp-bar bg-brand-gold absolute inset-0" />
              </span>
            ))}
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="bp-nav pointer-events-auto mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium tracking-[0.18em] uppercase sm:text-[13px] 2xl:text-[14px] min-[120rem]:mt-9 min-[120rem]:gap-x-4 min-[120rem]:text-[17px] min-[160rem]:mt-12 min-[160rem]:gap-x-5 min-[160rem]:text-[23px]"
          >
            <Link
              href={homeHref}
              className="hover:text-brand-gold font-bold text-white transition-colors duration-300"
            >
              {homeLabel}
            </Link>

            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <div
                  key={`${item.label}-${index}`}
                  className="flex min-w-0 items-center gap-3 min-[120rem]:gap-4 min-[160rem]:gap-5"
                >
                  <span className="text-brand-gold" aria-hidden="true">
                    /
                  </span>
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="hover:text-brand-gold text-white/80 transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current={isLast ? 'page' : undefined} className="text-brand-gold">
                      {item.label}
                    </span>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
