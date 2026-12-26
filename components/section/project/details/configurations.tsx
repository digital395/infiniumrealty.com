'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { isLeadValid } from '@/lib/LeadVerification';

const loadPopup = () => import('@/components/common/popup');
const EnquiryModal = dynamic(loadPopup, { ssr: false });

export interface ProjectHome {
  type: string;
  area: string;
  /** Central 16 only: land area per villa */
  landArea?: string;
  /** Shown as-is, e.g. "Rs.1.07 Crs Onwards*" */
  price?: string;
  /** Harmony only */
  launchPrice?: string;
  /** Harmony only */
  specialOffer?: string;
  /** Shows the red SOLD OUT badge instead of a price */
  soldOut?: boolean;
}

export interface ProjectHomesProps {
  eyebrow?: string;
  title?: string;
  /** Real render, transparent background (webp/png). Different per project. */
  image: string;
  /** Pencil-stroke SVG for this project (same-origin, e.g. /images/...). */
  sketch?: string;
  /** "light" = cream strokes already; "dark" = graphite strokes, auto-inverted to cream. */
  sketchTone?: 'light' | 'dark';
  imageAlt?: string;
  /** Intrinsic size of the render, used for the aspect ratio. */
  imageWidth?: number;
  imageHeight?: number;
  configurations: ProjectHome[];
  brochureLabel?: string;
  brochureUrl?: string;
  projectName?: string;
}

/* Pencil drawing timing (seconds) */
const DRAW_TOTAL = 3.2; // all strokes have started by here
const STROKE_DURATION = 0.7; // each stroke takes this long to trace

/*
 * Scoped to .ph-* and wrapped in @layer components, so Tailwind utilities always win.
 * --t (set on the section's panel) = when the colour render starts.
 */
const STYLES = `
@layer components {
  .ph-grid {
    background-image:
      linear-gradient(rgb(244 241 234 / .07) 1px, transparent 1px),
      linear-gradient(90deg, rgb(244 241 234 / .07) 1px, transparent 1px);
    background-size: 2.5rem 2.5rem;
    animation:
      ph-fade-in 1.2s ease-out both,
      ph-fade-out 1.6s ease-in calc(var(--t) + 3.4s) forwards;
  }
  @media (min-width: 48rem) {
    .ph-grid { background-size: 3.5rem 3.5rem; }
  }
  .ph-float { animation: ph-float 7s ease-in-out calc(var(--t) + 4s) infinite; }
  .ph-color { animation: ph-color 3.4s ease-out var(--t) both; }
  .ph-lines {
    animation: ph-fade-out 1.6s ease-in calc(var(--t) + 3.4s) forwards;
    filter: drop-shadow(0 0 1px rgb(244 241 234 / .35));
  }
  .ph-lines-dark {
    filter: invert(1) brightness(1.15) drop-shadow(0 0 1px rgb(244 241 234 / .35));
  }
  .ph-rise { animation: ph-rise 1s ease-out both; }

  @media (prefers-reduced-motion: reduce) {
    .ph-float, .ph-color, .ph-rise { animation: none; }
    .ph-lines, .ph-grid { display: none; }
  }
}
@keyframes ph-color {
  from { opacity: 0; filter: brightness(1.25) saturate(.15); }
  to { opacity: 1; filter: brightness(1) saturate(1); }
}
@keyframes ph-fade-in { from { opacity: 0; } }
@keyframes ph-fade-out { to { opacity: 0; } }
@keyframes ph-float { 50% { transform: translateY(-.3125rem); } }
@keyframes ph-rise { from { opacity: 0; transform: translateY(2rem); } }
`;

/*
 * --u is one "rem" for this section: 16px normally, larger on big screens
 * (18px at 2000x1000, 23px at 2560x1440). max() means it never stacks with a scaled root size.
 * --spacing makes Tailwind padding, margin and gap follow it too.
 */
const SCALE = '[--u:max(1rem,min(0.9vw,1.8vh,2rem))] [--spacing:calc(var(--u)/4)]';
const LABEL =
  'text-[length:calc(var(--u)*0.5625)] font-medium tracking-[0.18em] text-white/60 uppercase';
const VALUE =
  'text-[length:calc(var(--u)*0.8125)] font-light tracking-[0.01em] text-white/90 md:text-[length:calc(var(--u)*0.875)]';
const NOTE = 'text-[length:calc(var(--u)*0.625)] md:text-[length:calc(var(--u)*0.6875)]';
const COLUMNS = 'md:grid md:grid-cols-[1.1fr_1fr_1.2fr] md:gap-x-4';

/** True once the element has scrolled into view. */
function useInView<T extends Element>(threshold: number) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

/**
 * Loads a same-origin SVG and draws it stroke by stroke.
 * It goes into a shadow root: a <style> inside an inline SVG applies to the WHOLE page,
 * so without this, rules like `path { ... }` or `.cls-1 { ... }` restyle icons everywhere.
 */
function useSketchDraw(sketch: string | undefined, active: boolean) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failedSrc, setFailedSrc] = useState<string>();

  useEffect(() => {
    const host = hostRef.current;
    if (!active || !sketch || !host) return;

    const controller = new AbortController();

    const draw = async () => {
      try {
        const res = await fetch(sketch, { signal: controller.signal });
        if (!res.ok) throw new Error('sketch fetch failed');

        const text = await res.text();
        const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
        if (svg.nodeName.toLowerCase() !== 'svg') throw new Error('not an svg');

        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.display = 'block';

        const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
        root.replaceChildren(document.importNode(svg, true));

        const shapes = root.querySelectorAll<SVGGeometryElement>(
          'path, line, polyline, polygon, rect, circle, ellipse',
        );

        shapes.forEach((shape, i) => {
          const length = shape.getTotalLength();
          if (!Number.isFinite(length) || length === 0) return;

          shape.style.strokeDasharray = `${length}`;
          shape.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }], {
            duration: STROKE_DURATION * 1000,
            delay: (i / shapes.length) * DRAW_TOTAL * 1000,
            easing: 'cubic-bezier(.4,.1,.3,1)',
            fill: 'both',
          });
        });
      } catch {
        if (!controller.signal.aborted) setFailedSrc(sketch);
      }
    };

    void draw();
    return () => controller.abort();
  }, [active, sketch]);

  return { hostRef, failed: failedSrc === sketch };
}

function PriceCell({ home }: { home: ProjectHome }) {
  if (home.soldOut) {
    return (
      <span className="inline-block rounded-md bg-red-500/20 px-3 py-1.5 text-[length:calc(var(--u)*0.625)] font-bold tracking-[0.12em] whitespace-nowrap text-red-300 uppercase">
        Sold Out
      </span>
    );
  }

  if (!home.price) return <span className="text-white/40">—</span>;

  return (
    <div className="flex flex-col gap-1">
      <span>{home.price}</span>
      {home.launchPrice && (
        <span className={`${NOTE} text-white/60`}>Launch price: {home.launchPrice}</span>
      )}
      {home.specialOffer && (
        <span className={`${NOTE} text-[#f6c77a]`}>Special offer: {home.specialOffer}</span>
      )}
    </div>
  );
}

export default function ProjectHomes({
  eyebrow = 'THE HOMES',
  title = 'A home, considered.',
  image,
  sketch,
  sketchTone = 'light',
  imageAlt = 'Project residences',
  imageWidth = 1800,
  imageHeight = 1241,
  configurations,
  brochureLabel = 'DOWNLOAD PROJECT BROCHURE ↗',
  brochureUrl,
}: ProjectHomesProps) {
  const [panelRef, panelInView] = useInView<HTMLDivElement>(0.35);
  const [contentRef, contentInView] = useInView<HTMLDivElement>(0.15);
  const { hostRef, failed } = useSketchDraw(sketch, panelInView);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const handleBrochureClick = () => {
    if (!brochureUrl) return;

    if (isLeadValid()) {
      // Lead already submitted within the last 24 hours
      window.open(brochureUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setEnquiryOpen(true);
  };

  // Mouse parallax (never fires while touch scrolling)
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = parallaxRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.translate = `${x}rem ${y * 0.5}rem`;
  };

  const reveal = (ms: number) => ({
    className: contentInView ? 'ph-rise' : 'opacity-0',
    style: { animationDelay: `${ms}ms` },
  });

  /* When the colour render starts painting in over the pencil lines (seconds) */
  const colorStart = sketch ? DRAW_TOTAL + STROKE_DURATION - 0.5 : 0.2;

  return (
    <>
      <style>{STYLES}</style>

      <section className={`bg-brand-navy w-full text-[#f4f1ea] ${SCALE}`}>
        {/* Stacked until lg: two columns are too narrow for the table on tablets */}
        <div className="grid grid-cols-1 lg:min-h-[min(calc(var(--u)*45),100svh)] lg:grid-cols-[0.95fr_1.05fr]">
          {/* Animated building */}
          <div
            ref={panelRef}
            onMouseMove={handleMouseMove}
            style={{ '--t': `${colorStart}s` } as CSSProperties}
            className="relative h-[min(90vw,70svh)] overflow-hidden lg:h-auto"
          >
            {panelInView && (
              <>
                {sketch && <div className="ph-grid pointer-events-none absolute inset-0" />}

                {/* Width follows the panel; the svh cap stops it outgrowing short, wide screens */}
                <div className="pointer-events-none absolute right-0 bottom-0 w-[min(125%,100svh)] translate-x-[6%] lg:w-[min(130%,135svh)] lg:translate-x-0">
                  <div ref={parallaxRef} className="transition-[translate] duration-300 ease-out">
                    <div
                      className="ph-float relative"
                      style={{ aspectRatio: `${imageWidth} / ${imageHeight}` }}
                    >
                      <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        sizes="(max-width: 1024px) 125vw, 62vw"
                        draggable={false}
                        className="ph-color object-contain drop-shadow-[0_2rem_2.5rem_rgba(0,0,0,0.35)] select-none"
                      />

                      {sketch && (
                        <div
                          className={`ph-lines absolute inset-0 ${sketchTone === 'dark' ? 'ph-lines-dark' : ''}`}
                        >
                          <div ref={hostRef} className="size-full" />
                          {failed && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={sketch} alt="" className="absolute inset-0 size-full" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Content */}
          <div
            ref={contentRef}
            className="flex min-w-0 flex-col justify-center px-5 py-12 sm:px-8 md:px-12 md:py-20 lg:px-14 [@media(max-height:820px)]:md:py-12"
          >
            {/* keeps the table readable on very wide screens */}
            <div className="w-full max-w-[calc(var(--u)*48)]">
              {eyebrow && (
                <div {...reveal(100)}>
                  <p className="text-[length:calc(var(--u)*0.5625)] font-medium tracking-[0.22em] text-white/60 uppercase">
                    {eyebrow}
                  </p>
                </div>
              )}

              {title && (
                <div {...reveal(250)}>
                  <h2 className="mt-5 text-[length:clamp(calc(var(--u)*2.375),min(7vw,9svh),calc(var(--u)*3.625))] leading-[1.02] font-light tracking-[-0.045em] whitespace-pre-line text-white md:mt-6">
                    {title}
                  </h2>
                </div>
              )}

              <div {...reveal(400)}>
                <div className="mt-8 md:mt-12 [@media(max-height:820px)]:md:mt-8">
                  <div className={`hidden border-b border-white/20 pb-5 ${COLUMNS}`}>
                    <p className={LABEL}>HOME TYPE</p>
                    <p className={LABEL}>SUPER BUILT-UP AREA</p>
                    <p className={LABEL}>PRICE</p>
                  </div>

                  {configurations.map((home, index) => (
                    <div
                      key={`${home.type}-${index}`}
                      className={`border-b border-white/15 py-5 md:items-center md:py-4 [@media(max-height:820px)]:md:py-3 ${COLUMNS}`}
                    >
                      <div>
                        <p className={`${LABEL} mb-1 md:hidden`}>HOME TYPE</p>
                        <p
                          className={`${VALUE} max-md:text-[length:calc(var(--u)*0.9375)] max-md:font-normal`}
                        >
                          {home.type}
                        </p>
                        {home.landArea && (
                          <p className={`${NOTE} mt-1 text-white/60`}>Land area: {home.landArea}</p>
                        )}
                      </div>

                      {/* Phone: area + price share one row. md+: they become columns. */}
                      <div className="mt-3.5 grid grid-cols-2 gap-x-4 md:contents">
                        <div>
                          <p className={`${LABEL} mb-1 md:hidden`}>SUPER BUILT-UP AREA</p>
                          <p className={VALUE}>{home.area}</p>
                        </div>
                        <div>
                          <p className={`${LABEL} mb-1 md:hidden`}>PRICE</p>
                          <div className={VALUE}>
                            <PriceCell home={home} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div {...reveal(550)}>
                <button
                  type="button"
                  onClick={handleBrochureClick}
                  onPointerEnter={loadPopup}
                  disabled={!brochureUrl}
                  className="mt-8 flex min-h-12 w-full cursor-pointer items-center justify-center border border-white/25 px-5 text-[length:calc(var(--u)*0.625)] font-medium tracking-[0.2em] text-white/90 uppercase transition-colors duration-300 hover:border-white/60 hover:text-white active:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 md:mt-12 md:w-auto md:border-0 md:px-0 md:text-white/75"
                >
                  {brochureLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        isDownload
        brochureUrl={brochureUrl}
      />
    </>
  );
}
