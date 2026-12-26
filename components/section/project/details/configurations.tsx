'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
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

const LABEL = 'text-[9px] font-medium tracking-[0.18em] text-white/60 uppercase';
const VALUE = 'text-[13px] font-light tracking-[0.01em] text-white/90 md:text-[14px]';

/* Building width inside the left panel (tweak to zoom the building in/out) */
const BUILDING_W = 'w-[125%] translate-x-[6%] md:w-[130%] md:translate-x-0';

/* Pencil drawing timing (seconds) */
const DRAW_TOTAL = 3.2; // all strokes finish starting by here
const STROKE_DUR = 0.7; // each stroke takes this long to trace

function PriceCell({ home }: { home: ProjectHome }) {
  if (home.soldOut) {
    return (
      <span className="inline-block rounded-md bg-red-500/20 px-3 py-1.5 text-[9px] font-bold tracking-[0.12em] whitespace-nowrap text-red-300 uppercase md:text-[10px]">
        Sold Out
      </span>
    );
  }

  if (!home.price) return <span className="text-white/40">—</span>;

  return (
    <div className="flex flex-col gap-1">
      <span>{home.price}</span>
      {home.launchPrice && (
        <span className="text-[10px] text-white/60 md:text-[11px]">
          Launch price: {home.launchPrice}
        </span>
      )}
      {home.specialOffer && (
        <span className="text-[10px] text-[#f6c77a] md:text-[11px]">
          Special offer: {home.specialOffer}
        </span>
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
  projectName = '',
}: ProjectHomesProps) {
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const [svgFailed, setSvgFailed] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const parallax = useRef<HTMLDivElement>(null);
  const strokesRef = useRef<HTMLDivElement>(null);

  const handleBrochureClick = () => {
    if (!brochureUrl) return;

    if (isLeadValid()) {
      // Lead already submitted within the last 24 hours
      window.open(brochureUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    // Collect the lead first
    setEnquiryOpen(true);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Start only when the panel scrolls into view
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load the sketch SVG inline and make every stroke draw itself
  useEffect(() => {
    if (!inView || !sketch) return;
    const host = strokesRef.current;
    if (!host) return;

    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(sketch);
        if (!res.ok) throw new Error('sketch fetch failed');
        const text = await res.text();
        if (cancelled) return;

        const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
        const svg = doc.documentElement;
        if (!svg || svg.nodeName.toLowerCase() !== 'svg') {
          throw new Error('not an svg');
        }
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.display = 'block';

        host.innerHTML = '';
        host.appendChild(document.importNode(svg, true));

        const shapes = Array.from(
          host.querySelectorAll<SVGGeometryElement>(
            'path, line, polyline, polygon, rect, circle, ellipse',
          ),
        );
        const n = shapes.length || 1;

        shapes.forEach((el, i) => {
          let len = 0;
          try {
            len = el.getTotalLength();
          } catch {
            len = 0;
          }
          if (!len || !isFinite(len)) return;

          // keep document order: big structure first, details later
          const delay = (i / n) * DRAW_TOTAL;

          el.style.strokeDasharray = `${len}`;
          el.style.strokeDashoffset = `${len}`;
          el.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
            duration: STROKE_DUR * 1000,
            delay: delay * 1000,
            easing: 'cubic-bezier(.4,.1,.3,1)',
            fill: 'both',
          });
        });
      } catch {
        if (!cancelled) setSvgFailed(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [inView, sketch]);

  // Mouse parallax, scoped to the left panel (mouse only, never fires on touch)
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = parallax.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 16;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reveal = (delay: number) => ({
    className: `transition-all duration-1000 ease-out ${
      mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  const hasSketch = Boolean(sketch);

  /* Timeline (seconds)
     0                 pencil strokes trace themselves, one after another
     DRAW_TOTAL+0.2    colour render is painted in over the lines
     + 3.4             lines + grid fade away, building floats gently */
  const t = hasSketch ? DRAW_TOTAL + STROKE_DUR - 0.5 : 0.2;

  const strokeFilter =
    sketchTone === 'dark'
      ? 'invert(1) brightness(1.15) drop-shadow(0 0 1px rgba(244,241,234,.35))'
      : 'drop-shadow(0 0 1px rgba(244,241,234,.35))';

  return (
    <>
      <section className="bg-brand-navy w-full text-[#f4f1ea]">
        <style>{`
          @keyframes ph-color-fade {
            from { opacity: 0; filter: brightness(1.25) saturate(0.15); }
            to   { opacity: 1; filter: brightness(1) saturate(1); }
          }
          @keyframes ph-fade-out { from { opacity: 1; } to { opacity: 0; } }
          @keyframes ph-fade-in  { from { opacity: 0; } to { opacity: 1; } }
          @keyframes ph-float {
            0%,100% { transform: translateY(0); }
            50%     { transform: translateY(-5px); }
          }

          /* Drafting grid: finer cells on phones, original size from md up */
          .ph-grid {
            background-image:
              linear-gradient(rgba(244,241,234,.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(244,241,234,.07) 1px, transparent 1px);
            background-size: 40px 40px;
          }
          @media (min-width: 768px) {
            .ph-grid { background-size: 56px 56px; }
          }

          @media (prefers-reduced-motion: reduce) {
            .ph-anim { animation: none !important; }
            .ph-lines, .ph-grid { display: none !important; }
          }
        `}</style>

        <div className="grid w-full grid-cols-1 md:min-h-180 md:grid-cols-[0.95fr_1.05fr]">
          {/* ANIMATED BUILDING (full bleed, constant brand-navy background) */}
          <div
            ref={panelRef}
            onMouseMove={onMove}
            className="bg-brand-navy relative min-h-85 w-full overflow-hidden sm:min-h-105 md:min-h-full"
          >
            {/* drafting grid: the "drawing board" feel */}
            {hasSketch && inView && (
              <div
                className="ph-anim ph-grid pointer-events-none absolute inset-0"
                style={{
                  animation: `ph-fade-in 1.2s ease-out 0s both, ph-fade-out 1.6s ease-in ${t + 3.4}s forwards`,
                }}
              />
            )}

            {/* BUILDING */}
            {inView && (
              <div className={`pointer-events-none absolute right-0 bottom-0 ${BUILDING_W}`}>
                <div ref={parallax} className="transition-transform duration-300 ease-out">
                  <div
                    className="ph-anim relative w-full"
                    style={{
                      aspectRatio: `${imageWidth} / ${imageHeight}`,
                      animation: `ph-float 7s ease-in-out ${t + 4}s infinite`,
                    }}
                  >
                    {/* real render, painted in after the drawing */}
                    <div
                      className="ph-anim absolute inset-0"
                      style={{
                        animation: `ph-color-fade 3.4s ease-out ${t}s both`,
                      }}
                    >
                      <Image
                        src={image}
                        alt={imageAlt}
                        width={imageWidth}
                        height={imageHeight}
                        sizes="(max-width: 768px) 125vw, 65vw"
                        className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)] select-none"
                        draggable={false}
                      />
                    </div>

                    {/* pencil strokes: traced stroke by stroke, then fade away */}
                    {hasSketch && (
                      <div
                        className="ph-anim ph-lines absolute inset-0"
                        style={{
                          animation: `ph-fade-out 1.6s ease-in ${t + 3.4}s forwards`,
                          filter: strokeFilter,
                        }}
                      >
                        <div ref={strokesRef} className="h-full w-full" />

                        {/* fallback if the SVG could not be loaded inline */}
                        {svgFailed && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={sketch}
                            alt=""
                            aria-hidden
                            draggable={false}
                            className="absolute inset-0 h-full w-full select-none"
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CONTENT */}
          <div className="flex flex-col px-5 py-12 sm:px-8 md:px-12 md:py-24 lg:px-14 lg:py-21.5 xl:pr-11.5">
            {eyebrow && (
              <p
                className={`text-[9px] font-medium tracking-[0.22em] text-white/60 uppercase ${reveal(300).className}`}
                style={reveal(300).style}
              >
                {eyebrow}
              </p>
            )}

            {title && (
              <h2
                className={`mt-5 text-[38px] leading-[1.02] font-light tracking-[-0.045em] whitespace-pre-line text-white sm:text-[48px] md:mt-8 md:text-[54px] lg:text-[58px] ${reveal(500).className}`}
                style={reveal(500).style}
              >
                {title}
              </h2>
            )}

            {/* Table */}
            <div className={`mt-8 md:mt-12 ${reveal(700).className}`} style={reveal(700).style}>
              {/* Desktop header */}
              <div className="hidden grid-cols-[1.1fr_1fr_1.2fr] gap-x-4 border-b border-white/20 pb-5 md:grid">
                <p className={LABEL}>HOME TYPE</p>
                <p className={LABEL}>SUPER BUILT-UP AREA</p>
                <p className={LABEL}>PRICE</p>
              </div>

              {configurations.map((home, index) => (
                <div
                  key={`${home.type}-${index}`}
                  className="border-b border-white/15 py-5 md:grid md:grid-cols-[1.1fr_1fr_1.2fr] md:items-center md:gap-x-4 md:py-4.25"
                >
                  {/* Home type */}
                  <div>
                    <p className={`${LABEL} mb-1 md:hidden`}>HOME TYPE</p>
                    <p className={`${VALUE} max-md:text-[15px] max-md:font-normal`}>{home.type}</p>
                    {home.landArea && (
                      <p className="mt-1 text-[10px] text-white/60 md:text-[11px]">
                        Land area: {home.landArea}
                      </p>
                    )}
                  </div>

                  {/* Phone: area + price share one row. md+: they become grid columns. */}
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

            {/* Brochure: full-width tap target on phone, text link on md+ */}
            <div
              className={`mt-8 md:mt-auto md:pt-16 ${reveal(900).className}`}
              style={reveal(900).style}
            >
              <button
                type="button"
                onClick={handleBrochureClick}
                onMouseEnter={loadPopup}
                disabled={!brochureUrl}
                className="flex min-h-12 w-full cursor-pointer items-center justify-center border border-white/25 px-5 text-[10px] font-medium tracking-[0.2em] text-white/90 uppercase transition-colors duration-300 hover:border-white/60 hover:text-white active:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 md:inline-flex md:min-h-0 md:w-auto md:justify-start md:border-0 md:px-0 md:text-[9px] md:text-white/75 md:active:bg-transparent"
              >
                {brochureLabel}
              </button>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal
        open={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        isDownload
        brochureUrl={brochureUrl}
        // projectName={projectName}
      />
    </>
  );
}
