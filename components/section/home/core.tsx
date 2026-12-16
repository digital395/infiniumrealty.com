'use client';

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';

/* -------------------------------------------------------------------------- */
/*  PALETTE — navy and gold only                                              */
/* -------------------------------------------------------------------------- */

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

// Display face. Load a serif (e.g. Cormorant Garamond via next/font) and expose it
// as --font-display; until then it falls back to Georgia / Times.
// const DISPLAY_FONT =
//   'var(--font-display, "Cormorant Garamond", "Cormorant", "Times New Roman", Georgia, serif)';

/* -------------------------------------------------------------------------- */
/*  A true lemniscate, generated from maths so the ∞ is exact and symmetrical  */
/*  x = A·cos t      y = B·sin 2t                                              */
/*  All paths start at the centre crossing, so the loop can draw outwards.     */
/* -------------------------------------------------------------------------- */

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

// Concentric engraved lines, like the guilloché on a watch dial or a bank note.
// On phones only the first three are drawn (the rest are hidden with CSS).
const RINGS = [
  { s: 1.0, w: 0.9, o: 0.32 },
  { s: 0.94, w: 0.4, o: 0.22 },
  { s: 0.88, w: 0.36, o: 0.16 },
  { s: 0.82, w: 0.32, o: 0.12 },
  { s: 0.76, w: 0.3, o: 0.09 },
  { s: 0.7, w: 0.28, o: 0.06 },
];

/* -------------------------------------------------------------------------- */
/*  Buildings marquee — your own images from /public                          */
/*  h = height of each building as a % of the strip, so the line has rhythm.  */
/*  Transparent PNG / WebP cut-outs look best. For phones keep each file       */
/*  under ~150 KB (about 800px tall is plenty).                               */
/* -------------------------------------------------------------------------- */

const BUILDINGS: { src: string; h: number }[] = [
  { src: '/images/home/core/altitude.webp', h: 92 },
  { src: '/images/home/core/central16.webp', h: 100 },
  { src: '/images/home/core/harmony.webp', h: 84 },
  { src: '/images/home/core/lotusmeadows.webp', h: 96 },
  { src: '/images/home/core/onelife.webp', h: 96 },
  { src: '/images/home/core/crimson.webp', h: 96 },
  { src: '/images/home/core/sky9.webp', h: 96 },
  // { src: '/images/home/core/buildings/building-5.png', h: 88 },
];

/* -------------------------------------------------------------------------- */
/*  SPEED KNOBS                                                               */
/* -------------------------------------------------------------------------- */

// Marquee speed in pixels per second (higher = faster).
const MARQUEE_SPEED_DESKTOP = 170;
const MARQUEE_SPEED_MOBILE = 125;

// The buildings start rising once this much of the core has been revealed (0 – 1).
const RISE_AT = 0.22;
const RISE_SECONDS = 1.0; // how long one building takes to rise
const RISE_SPREAD = 0.45; // seconds between the first and last building starting

const isPhone = () => window.matchMedia('(max-width: 767px)').matches;

/* -------------------------------------------------------------------------- */
/*  Lettering                                                                 */
/* -------------------------------------------------------------------------- */

const ivoryChar: CSSProperties = {
  color: BRAND.ivory,
};

// Gold metal with a travelling highlight (driven by the --shine variable)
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
                className={`core-char inline-block ${gold ? 'core-gold-char' : ''}`}
                style={gold ? goldChar : ivoryChar}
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

/* -------------------------------------------------------------------------- */

export default function Core() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef(false);

  // Idle animations (comet, glow, shine, marquee) only run while the core is on
  // screen. Off screen they are paused, which saves battery and frames on phones.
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

  // How many copies of the building list the track needs so it can never run
  // out of buildings, whatever the screen width. Measured below, not guessed.
  const [copies, setCopies] = useState(3);

  // Phones get a lighter look (no reflection / image filters)
  const [lite, setLite] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    setLite(mq.matches);
    const on = () => setLite(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  // Idle life: light runs along the ∞ forever, the glow breathes,
  // the gold of the name catches the light letter by letter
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

      // heavier effects are skipped on phones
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

  // SEAMLESS MARQUEE
  // The track is shifted by exactly ONE group's width and then restarts. Because the
  // next group is an identical copy sitting in that spot, the restart is invisible.
  // The group width is measured with ResizeObserver (layout size, unaffected by the
  // zoom transform, fractional pixels) so the loop never drifts or jumps, and the
  // number of copies is raised until the track always covers the whole screen.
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
      // +120px covers the pointer-parallax drift at the edges, +1 covers the shift
      const need = Math.max(2, Math.ceil((section.clientWidth + 120) / gw) + 1);
      setCopies((c) => (c === need ? c : need));
    };

    const run = (w: number) => {
      if (reduce) return;
      const speed = isPhone() ? MARQUEE_SPEED_MOBILE : MARQUEE_SPEED_DESKTOP;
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

  // BUILDINGS RISE FROM THE BOTTOM
  // Each building slides up out of the ground, ripple-style from left to right.
  // It starts once the core is being revealed (the gold edge of the curtain, or a
  // fully open core) and plays back in reverse when you scroll back up.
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

      const sr = section.getBoundingClientRect();
      let revealed = 0;
      if (edge) {
        const er = edge.getBoundingClientRect();
        revealed = 1 - (er.top - sr.top) / Math.max(1, sr.height);
      }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copies]);

  // Pointer parallax (mouse only): the loop and the skyline drift at different depths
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

  // Per-building image look: full effects on desktop, plain image on phones
  const buildingImgStyle: CSSProperties | undefined = lite
    ? undefined
    : {
        filter: 'brightness(0.88) contrast(1.05) saturate(0.75)',
        // soft polished-floor reflection (Chrome / Safari / Edge)
        WebkitBoxReflect: 'below 0 linear-gradient(transparent 68%, rgba(255,255,255,0.2))',
      };

  return (
    <section
      ref={sectionRef}
      className="core-reveal absolute inset-0 z-20 overflow-hidden"
      style={{ background: BRAND.navy, clipPath: CLOSED, WebkitClipPath: CLOSED }}
    >
      {/* gold leading edge of the curtain as it rises */}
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
        {/* warm light behind the loop */}
        <div aria-hidden="true" className="core-glow pointer-events-none absolute inset-0">
          <div
            className="core-glow-pulse absolute inset-0 will-change-transform"
            style={{
              background:
                'radial-gradient(58% 48% at 50% 44%, rgba(201,162,75,0.24) 0%, rgba(201,162,75,0) 70%)',
            }}
          />
        </div>

        {/* depth: deeper navy at the edges and toward the ground */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              `radial-gradient(120% 100% at 50% 45%, rgba(12,20,36,0) 52%, rgba(12,20,36,0.78) 100%),` +
              `linear-gradient(180deg, rgba(12,20,36,0) 60%, rgba(12,20,36,0.7) 100%)`,
          }}
        />

        {/* title-deed frame: four hairlines that draw clockwise, with corner ticks */}
        <div
          aria-hidden="true"
          className="core-frame pointer-events-none absolute inset-4 z-30 sm:inset-8"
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
              className={`core-tick absolute h-4 w-4 ${cls}`}
              style={{ borderColor: BRAND.goldLight }}
            />
          ))}
        </div>

        {/* THE INFINITY — engraved concentric lines, drawn outwards from the crossing */}
        <div
          aria-hidden="true"
          className="core-infinity pointer-events-none absolute inset-0 z-10 flex items-center justify-center pb-[9%]"
        >
          <svg
            viewBox="-215 -125 430 250"
            className="h-auto overflow-visible"
            style={{ width: 'min(96vw, 1250px, 104svh)' }}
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

            {/* soft glow under the outer line (blur filter: hidden on phones) */}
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

            {/* two lights that never stop travelling the loop */}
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

        {/* buildings marquee: your images rise from the ground, then glide past a gold horizon */}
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
            {/* the strip: identical groups end to end, so the restart is invisible */}
            <div
              ref={trackRef}
              className="core-marquee-track absolute top-0 left-0 flex h-[78%] w-max will-change-transform"
            >
              {Array.from({ length: copies }, (_, copy) => (
                <div key={copy} className="core-marquee-group flex h-full shrink-0 items-end">
                  {BUILDINGS.map((b, i) => (
                    <div
                      key={`${copy}-${i}`}
                      className="core-bld shrink-0 pr-[clamp(16px,3vw,56px)]"
                      style={{ height: `${b.h}%` }}
                    >
                      <img
                        src={b.src}
                        alt=""
                        width={800}
                        height={800}
                        draggable={false}
                        decoding="async"
                        className="h-full w-auto max-w-none select-none"
                        style={buildingImgStyle}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* navy haze that seats the buildings on the ground */}
            <div
              className="absolute inset-x-0 top-[40%] h-[38%]"
              style={{
                background: `linear-gradient(180deg, rgba(24,34,56,0) 0%, rgba(24,34,56,0.55) 100%)`,
              }}
            />

            {/* gold horizon line */}
            <div
              className="core-horizon absolute inset-x-0 top-[78%] h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${BRAND.goldLight} 50%, transparent)`,
              }}
            />
          </div>
        </div>

        {/* headline */}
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
            aria-label="The Possibilities Are Infinite. The Signature Is INFINIUM."
            className="relative leading-[1.1] font-light tracking-[-0.01em] [text-shadow:0_6px_34px_rgba(12,20,36,0.7)] max-md:[text-shadow:0_2px_12px_rgba(12,20,36,0.75)]"
            style={{
              // fontFamily: DISPLAY_FONT,
              fontSize: 'clamp(30px, 5.6vw, 84px)',
            }}
          >
            <span className="core-line block">
              <Chars text="The Possibilities Are Infinite." />
            </span>
            <span className="core-line mt-[0.4em] block">
              <Chars text="The Signature Is" />{' '}
              <span className="inline-block font-medium tracking-[0.08em]">
                <Chars text="INFINIUM." gold />
              </span>
            </span>
          </h2>

          {/* rule with a small infinity at its centre */}
          <div aria-hidden="true" className="relative mt-6 flex items-center gap-4 sm:mt-10">
            <span
              className="core-rule h-px w-14 sm:w-32"
              style={{ background: `linear-gradient(90deg, transparent, ${BRAND.gold})` }}
            />
            <svg
              className="core-rule-mark h-4 w-9"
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
              className="core-rule h-px w-14 sm:w-32"
              style={{ background: `linear-gradient(90deg, ${BRAND.gold}, transparent)` }}
            />
          </div>
        </div>
<div
  aria-hidden="true"
  className="absolute bottom-2 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-1 text-[#F1DDA0]"
>
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 5v14" />
    <path d="m6 13 6 6 6-6" />
  </svg>

  <span className="text-[9px] tracking-[0.3em]">
    SCROLL DOWN
  </span>
</div>
        {/* fine film grain (desktop only) */}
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
