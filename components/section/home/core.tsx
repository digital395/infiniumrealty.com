'use client';

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';

export type CoreData = {
  headline: { lineOne: string; lineTwoPrefix: string; brand: string };
  scrollLabel: string;
  buildings: readonly { src: string; h: number }[];
};

const BRAND = {
  navy: '#182238',
  navyDeep: '#0C1424',
  navyLift: '#22304F',
  gold: '#C9A24B',
  goldLight: '#F1DDA0',
  goldDark: '#8E6B26',
  ivory: '#F6EEDB',
} as const;

const CLOSED = 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)';

const A = 200;
const B = 92;
const HALF = Math.PI / 2;

function lemniscate(t0: number, t1: number, steps: number) {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = t0 + ((t1 - t0) * i) / steps;
    const x = (A * Math.cos(t)).toFixed(2);
    const y = (B * Math.sin(2 * t)).toFixed(2);
    d += `${i === 0 ? 'M' : 'L'}${x} ${y} `;
  }
  return d.trim();
}

const LOBE_LEFT = lemniscate(HALF, 3 * HALF, 120);
const LOBE_RIGHT = lemniscate(HALF, -HALF, 120);
const FULL = lemniscate(HALF, HALF + 2 * Math.PI, 240);

const RINGS = [
  { s: 1.0, w: 0.9, o: 0.32 },
  { s: 0.94, w: 0.4, o: 0.22 },
  { s: 0.88, w: 0.36, o: 0.16 },
  { s: 0.82, w: 0.32, o: 0.12 },
  { s: 0.76, w: 0.3, o: 0.09 },
  { s: 0.7, w: 0.28, o: 0.06 },
];

const MARQUEE_SPEED_DESKTOP = 170;
const MARQUEE_SPEED_MOBILE = 125;

const RISE_AT = 0.22;
const RISE_SECONDS = 1.0;
const RISE_SPREAD = 0.45;

const isPhone = () => window.matchMedia('(max-width: 767px)').matches;

const goldChar = {
  backgroundImage:
    'linear-gradient(105deg, transparent 38%, rgba(255,250,230,0.95) 50%, transparent 62%), ' +
    `linear-gradient(180deg, ${BRAND.goldLight} 0%, ${BRAND.gold} 48%, ${BRAND.goldDark} 100%)`,
  backgroundSize: '250% 100%, 100% 100%',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'calc(var(--shine) * 1%) 0, 0 0',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
  paddingBottom: '0.12em',
  marginBottom: '-0.12em',
  '--shine': 150,
} as CSSProperties;

function Chars({ text, gold = false }: { text: string; gold?: boolean }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap">
            {[...word].map((ch, ci) => (
              <span
                key={ci}
                aria-hidden="true"
                className={`core-char inline-block ${gold ? 'core-gold-char' : 'text-[#F6EEDB]'}`}
                style={gold ? goldChar : undefined}
              >
                {ch}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}

export default function Core({ data }: { data: CoreData }) {
  const { headline, scrollLabel, buildings } = data;
  const ariaLabel = `${headline.lineOne} ${headline.lineTwoPrefix} ${headline.brand}`;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef(false);

  const idleRef = useRef<gsap.core.Animation[]>([]);
  const marqueeRef = useRef<gsap.core.Tween | null>(null);

  const applyIdle = (on: boolean) => {
    idleRef.current.forEach((t) => (on ? t.resume() : t.pause()));
    const m = marqueeRef.current;
    if (m) {
      if (on) m.resume();
      else m.pause();
    }
  };

  const [copies, setCopies] = useState(3);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const phone = isPhone();
    const list: gsap.core.Animation[] = [];

    const ctx = gsap.context(() => {
      gsap.utils.toArray<SVGPathElement>('.core-comet').forEach((el) => {
        const off = Number(el.getAttribute('data-off') || 0);
        list.push(
          gsap.fromTo(
            el,
            { strokeDashoffset: -off },
            { strokeDashoffset: -off - 1, duration: 7, ease: 'none', repeat: -1 },
          ),
        );
      });

      if (!phone) {
        list.push(
          gsap.to('.core-glow-pulse', {
            opacity: 0.7,
            scale: 1.06,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }),
          gsap.fromTo(
            '.core-gold-char',
            { '--shine': 150 },
            {
              '--shine': -60,
              duration: 1.0,
              ease: 'power2.inOut',
              stagger: 0.06,
              repeat: -1,
              repeatDelay: 2.5,
            },
          ),
        );
      }
    }, section);

    idleRef.current = list;
    if (!shownRef.current) list.forEach((t) => t.pause());

    return () => {
      ctx.revert();
      idleRef.current = [];
    };
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const group = track.querySelector<HTMLElement>('.core-marquee-group');
    if (!group) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let gw = 0;
    let tween: gsap.core.Tween | null = null;

    const fit = () => {
      if (!gw) return;
      const need = Math.max(2, Math.ceil((section.clientWidth + 120) / gw) + 1);
      setCopies((c) => (c === need ? c : need));
    };

    const run = (w: number) => {
      if (reduce) return;
      const scale = Math.max(1, section.clientWidth / 1440);
      const speed = (isPhone() ? MARQUEE_SPEED_MOBILE : MARQUEE_SPEED_DESKTOP) * scale;
      const progress = tween ? tween.progress() : 0;
      tween?.kill();
      tween = gsap.fromTo(
        track,
        { x: 0 },
        { x: -w, duration: w / speed, ease: 'none', repeat: -1 },
      );
      tween.progress(progress);
      if (!shownRef.current) tween.pause();
      marqueeRef.current = tween;
    };

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target !== group) continue;
        const w = entry.borderBoxSize?.[0]?.inlineSize ?? entry.contentRect.width;
        if (w > 0 && Math.abs(w - gw) > 0.25) {
          gw = w;
          run(w);
        }
      }
      fit();
    });

    ro.observe(group);
    ro.observe(section);

    return () => {
      ro.disconnect();
      tween?.kill();
      marqueeRef.current = null;
      gsap.set(track, { clearProps: 'x' });
    };
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const blds = gsap.utils.toArray<HTMLElement>('.core-bld', section);
    if (!blds.length) return;

    const edge = section.querySelector<HTMLElement>('.core-edge');
    const sr0 = section.getBoundingClientRect();

    gsap.set(blds, { yPercent: shownRef.current ? 0 : 150 });

    const tl = gsap.timeline({ paused: true });
    tl.to(blds, {
      yPercent: 0,
      duration: RISE_SECONDS,
      ease: 'power3.out',
      stagger: (_i, el) => {
        const x = (el as HTMLElement).getBoundingClientRect().left - sr0.left;
        return Math.min(1, Math.max(0, x / Math.max(1, sr0.width))) * RISE_SPREAD;
      },
    });
    if (shownRef.current) tl.progress(1);

    let frame = 0;
    const check = () => {
      if (++frame % 3) return;

      const top = edge ? parseFloat(edge.style.top || '100') : 100;
      const revealed = 1 - top / 100;
      const fullyOpen = section.style.clipPath === 'none';

      if (!shownRef.current && (revealed > RISE_AT || fullyOpen)) {
        shownRef.current = true;
        tl.play();
        applyIdle(true);
      } else if (shownRef.current && revealed < 0.02 && !fullyOpen) {
        shownRef.current = false;
        tl.reverse();
        applyIdle(false);
      }
    };

    gsap.ticker.add(check);
    return () => {
      gsap.ticker.remove(check);
      tl.kill();
    };
  }, [copies]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    const inf = section.querySelector<HTMLElement>('.core-infinity');
    const sky = section.querySelector<HTMLElement>('.core-sky');
    if (!inf || !sky) return;

    const ix = gsap.quickTo(inf, 'x', { duration: 1.1, ease: 'power3.out' });
    const iy = gsap.quickTo(inf, 'y', { duration: 1.1, ease: 'power3.out' });
    const sx = gsap.quickTo(sky, 'x', { duration: 1.1, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ix(nx * 22);
      iy(ny * 14);
      sx(nx * -34);
    };

    section.addEventListener('pointermove', onMove);
    return () => section.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="core-reveal absolute inset-0 z-20 overflow-hidden"
      style={{ background: BRAND.navy, clipPath: CLOSED, WebkitClipPath: CLOSED }}
    >
      <div
        aria-hidden="true"
        className="core-edge pointer-events-none absolute left-0 z-50 h-0.5 w-full"
        style={{
          top: '100%',
          background: `linear-gradient(90deg, transparent, ${BRAND.goldLight} 50%, transparent)`,
          boxShadow: '0 0 26px 2px rgba(241,221,160,0.55)',
        }}
      />

      <div className="core-zoom relative h-full w-full will-change-transform">
        <div aria-hidden="true" className="core-glow pointer-events-none absolute inset-0">
          <div
            className="core-glow-pulse absolute inset-0 will-change-transform"
            style={{
              background:
                'radial-gradient(58% 48% at 50% 44%, rgba(201,162,75,0.24) 0%, rgba(201,162,75,0) 70%)',
            }}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              `radial-gradient(120% 100% at 50% 45%, rgba(12,20,36,0) 52%, rgba(12,20,36,0.78) 100%),` +
              `linear-gradient(180deg, rgba(12,20,36,0) 60%, rgba(12,20,36,0.7) 100%)`,
          }}
        />

        <div
          aria-hidden="true"
          className="core-frame pointer-events-none absolute inset-4 z-30 sm:inset-8 min-[120rem]:inset-12 min-[160rem]:inset-16"
        >
          {(
            [
              ['core-fl-t', 'left-0 right-0 top-0 h-px'],
              ['core-fl-r', 'bottom-0 right-0 top-0 w-px'],
              ['core-fl-b', 'bottom-0 left-0 right-0 h-px'],
              ['core-fl-l', 'bottom-0 left-0 top-0 w-px'],
            ] as const
          ).map(([cls, pos]) => (
            <span
              key={cls}
              className={`${cls} absolute ${pos}`}
              style={{ background: 'rgba(201,162,75,0.4)' }}
            />
          ))}
          {(
            [
              'left-[-1px] top-[-1px] border-l border-t',
              'right-[-1px] top-[-1px] border-r border-t',
              'bottom-[-1px] left-[-1px] border-b border-l',
              'bottom-[-1px] right-[-1px] border-b border-r',
            ] as const
          ).map((cls) => (
            <span
              key={cls}
              className={`core-tick absolute h-4 w-4 min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-8 min-[160rem]:w-8 ${cls}`}
              style={{ borderColor: BRAND.goldLight }}
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          className="core-infinity pointer-events-none absolute inset-0 z-10 flex items-center justify-center pb-[9%]"
        >
          <svg
            viewBox="-215 -125 430 250"
            className="h-auto w-[min(96vw,1250px,104svh)] overflow-visible min-[120rem]:w-[min(90vw,1700px,104svh)] min-[160rem]:w-[min(90vw,2400px,104svh)]"
            fill="none"
          >
            <defs>
              <linearGradient
                id="core-gold"
                gradientUnits="userSpaceOnUse"
                x1="-200"
                y1="0"
                x2="200"
                y2="0"
              >
                <stop offset="0" stopColor={BRAND.goldDark} />
                <stop offset="0.22" stopColor={BRAND.gold} />
                <stop offset="0.5" stopColor={BRAND.goldLight} />
                <stop offset="0.78" stopColor={BRAND.gold} />
                <stop offset="1" stopColor={BRAND.goldDark} />
              </linearGradient>
            </defs>

            {[LOBE_LEFT, LOBE_RIGHT].map((d, i) => (
              <path
                key={`glow-${i}`}
                className="core-loop max-md:hidden"
                d={d}
                pathLength={1}
                stroke={BRAND.goldLight}
                strokeOpacity={0.12}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={1}
                strokeDashoffset={1}
                style={{ filter: 'blur(7px)' }}
              />
            ))}

            {RINGS.map((ring, r) => (
              <g
                key={r}
                className={r > 2 ? 'max-md:hidden' : undefined}
                transform={`scale(${ring.s})`}
                opacity={ring.o}
              >
                {[LOBE_LEFT, LOBE_RIGHT].map((d, i) => (
                  <path
                    key={i}
                    className="core-loop"
                    d={d}
                    pathLength={1}
                    stroke="url(#core-gold)"
                    strokeWidth={ring.w}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={1}
                    strokeDashoffset={1}
                  />
                ))}
              </g>
            ))}

            <g className="core-comet-wrap" style={{ opacity: 0 }}>
              {[0, 0.5].map((off) => (
                <g key={off}>
                  <path
                    className="core-comet max-md:hidden"
                    data-off={off}
                    d={FULL}
                    pathLength={1}
                    stroke={BRAND.goldLight}
                    strokeOpacity={0.9}
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeDasharray="0.05 0.95"
                    style={{ filter: 'blur(4px)' }}
                  />
                  <path
                    className="core-comet"
                    data-off={off}
                    d={FULL}
                    pathLength={1}
                    stroke="#FFF6D6"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeDasharray="0.05 0.95"
                  />
                </g>
              ))}
            </g>
          </svg>
        </div>

        <div
          aria-hidden="true"
          className="core-sky pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[40%] min-h-55"
        >
          <div
            className="core-marquee relative h-full w-full overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)',
              maskImage:
                'linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)',
            }}
          >
            <div
              ref={trackRef}
              className="core-marquee-track absolute top-0 left-0 flex h-[78%] w-max will-change-transform"
            >
              {Array.from({ length: copies }, (_, copy) => (
                <div key={copy} className="core-marquee-group flex h-full shrink-0 items-end">
                  {buildings.map((b, i) => (
                    <div
                      key={`${copy}-${i}`}
                      className="core-bld shrink-0 pr-[clamp(16px,3vw,56px)] min-[160rem]:pr-24"
                      style={{ height: `${b.h}%` }}
                    >
                      <img
                        src={b.src}
                        alt=""
                        width={800}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                        draggable={false}
                        className="h-full w-auto max-w-none filter-[brightness(0.88)_contrast(1.05)_saturate(0.75)] select-none [-webkit-box-reflect:below_0_linear-gradient(transparent_68%,rgba(255,255,255,0.2))] max-md:filter-none max-md:[-webkit-box-reflect:none]"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div
              className="absolute inset-x-0 top-[40%] h-[38%]"
              style={{
                background: `linear-gradient(180deg, rgba(24,34,56,0) 0%, rgba(24,34,56,0.55) 100%)`,
              }}
            />

            <div
              className="core-horizon absolute inset-x-0 top-[78%] h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${BRAND.goldLight} 50%, transparent)`,
              }}
            />
          </div>
        </div>

        <div className="core-content relative z-30 flex h-full w-full flex-col items-center justify-center px-5 pb-[9%] text-center sm:px-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(48% 34% at 50% 46%, rgba(12,20,36,0.6) 0%, rgba(12,20,36,0) 100%)',
            }}
          />

          <h2
            aria-label={ariaLabel}
            className="relative text-[clamp(30px,5.6vw,84px)] leading-[1.1] font-light tracking-[-0.01em] [text-shadow:0_6px_34px_rgba(12,20,36,0.7)] max-md:[text-shadow:0_2px_12px_rgba(12,20,36,0.75)] min-[120rem]:text-[108px] min-[160rem]:text-[150px]"
          >
            <span className="core-line block">
              <Chars text={headline.lineOne} />
            </span>
            <span className="core-line mt-[0.4em] block">
              <Chars text={headline.lineTwoPrefix} />{' '}
              <span className="inline-block font-medium tracking-[0.08em]">
                <Chars text={headline.brand} gold />
              </span>
            </span>
          </h2>

          <div
            aria-hidden="true"
            className="relative mt-6 flex items-center gap-4 sm:mt-10 min-[120rem]:mt-14 min-[120rem]:gap-6 min-[160rem]:mt-20 min-[160rem]:gap-8"
          >
            <span
              className="core-rule h-px w-14 sm:w-32 min-[120rem]:w-44 min-[160rem]:w-64"
              style={{ background: `linear-gradient(90deg, transparent, ${BRAND.gold})` }}
            />
            <svg
              className="core-rule-mark h-4 w-9 min-[120rem]:h-6 min-[120rem]:w-14 min-[160rem]:h-8 min-[160rem]:w-20"
              viewBox="-215 -110 430 220"
              fill="none"
              stroke={BRAND.goldLight}
              strokeWidth={22}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={FULL} />
            </svg>
            <span
              className="core-rule h-px w-14 sm:w-32 min-[120rem]:w-44 min-[160rem]:w-64"
              style={{ background: `linear-gradient(90deg, ${BRAND.gold}, transparent)` }}
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-28 min-[160rem]:h-44"
          style={{
            background: 'linear-gradient(180deg, rgba(12,20,36,0) 0%, rgba(12,20,36,0.85) 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="absolute bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-8 min-[120rem]:bottom-12 min-[160rem]:bottom-16"
          style={{
            color: BRAND.goldLight,
            filter: 'drop-shadow(0 2px 8px rgba(12,20,36,0.9))',
          }}
        >
          <span className="text-[11px] font-medium tracking-[0.35em] sm:text-sm min-[120rem]:text-lg min-[160rem]:text-2xl">
            {scrollLabel}
          </span>

          <svg
            className="animate-bounce min-[120rem]:h-8 min-[120rem]:w-8 min-[160rem]:h-11 min-[160rem]:w-11"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14" />
            <path d="m6 13 6 6 6-6" />
          </svg>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 opacity-[0.07] max-md:hidden"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />
      </div>
    </section>
  );
}
