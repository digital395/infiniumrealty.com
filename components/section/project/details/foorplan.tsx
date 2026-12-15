'use client';

import Image from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FloorPlan, FloorPlansData } from '@/data/project';

const pad = (n: number) => String(n).padStart(2, '0');

/** degrees between neighbouring sheets on the fan */
const STEP = 7;
/** sheets further than this from the active one are hidden */
const VISIBLE = 3;

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const Arrow = ({ dir }: { dir: 'l' | 'r' }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d={dir === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Expand = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */

function Lightbox({
  plans,
  index,
  setIndex,
  onClose,
}: {
  plans: FloorPlan[];
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const plan = plans[index];

  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const reset = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const zoom = useCallback((delta: number) => {
    setScale((s) => {
      const next = Math.min(4, Math.max(1, +(s + delta).toFixed(2)));
      if (next === 1) setPos({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const step = useCallback(
    (d: number) => {
      reset();
      setIndex((index + d + plans.length) % plans.length);
    },
    [index, plans.length, reset, setIndex],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === '+' || e.key === '=') zoom(0.5);
      if (e.key === '-') zoom(-0.5);
    };

    window.addEventListener('keydown', onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, step, zoom]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${plan.set ? `${plan.set} – ` : ''}${plan.title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-brand-navy text-white"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-4">
          <div className="hidden h-px w-10 bg-brand-gold sm:block" />
          <div>
            <p className="font-mono text-[8px] tracking-[0.3em] text-brand-gold">FLOOR PLAN</p>
            <p className="mt-1 text-xs tracking-wide text-white/80">
              {plan.set ? `${plan.set} · ` : ''}
              {plan.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => zoom(-0.5)}
            disabled={scale === 1}
            className="flex h-8 w-8 items-center justify-center border border-white/20 text-base transition hover:border-brand-gold hover:text-brand-gold disabled:opacity-30"
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="w-11 text-center font-mono text-[9px] text-white/60">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() => zoom(0.5)}
            disabled={scale === 4}
            className="flex h-8 w-8 items-center justify-center border border-white/20 text-base transition hover:border-brand-gold hover:text-brand-gold disabled:opacity-30"
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            onClick={onClose}
            className="ml-2 flex h-8 items-center gap-2 border border-white/20 px-3 font-mono text-[8px] tracking-[0.2em] transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy"
          >
            CLOSE
            <span>×</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div
        className="relative flex-1 touch-none select-none overflow-hidden"
        style={{ cursor: scale > 1 ? 'grab' : 'zoom-in' }}
        onWheel={(e) => zoom(e.deltaY < 0 ? 0.25 : -0.25)}
        onDoubleClick={() => (scale === 1 ? setScale(2) : reset())}
        onPointerDown={(e) => {
          if (scale === 1) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          setPos({
            x: drag.current.px + e.clientX - drag.current.x,
            y: drag.current.py + e.clientY - drag.current.y,
          });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <div
          className="absolute inset-4 bg-white sm:inset-8"
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            transition: drag.current ? 'none' : 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <Image
            key={plan.image}
            src={plan.image}
            alt={plan.title}
            fill
            sizes="100vw"
            quality={95}
            draggable={false}
            className="pointer-events-none object-contain p-3 sm:p-5"
          />
        </div>

        {plans.length > 1 && (
          <>
            <button
              onClick={() => step(-1)}
              aria-label="Previous plan"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-brand-navy/90 text-white transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:left-6"
            >
              <Arrow dir="l" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next plan"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-brand-navy/90 text-white transition hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy sm:right-6"
            >
              <Arrow dir="r" />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-center gap-3 border-t border-white/10 py-2.5">
        <span className="font-mono text-[8px] tracking-[0.25em] text-brand-gold">
          {pad(index + 1)}
        </span>
        <span className="h-px w-6 bg-white/20" />
        <span className="font-mono text-[8px] tracking-[0.22em] text-white/40">
          {pad(plans.length)}
        </span>
        <span className="ml-2 hidden text-[8px] tracking-[0.15em] text-white/35 sm:block">
          SCROLL TO ZOOM · DRAG TO PAN · DOUBLE CLICK TO RESET
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main section                                                        */
/* ------------------------------------------------------------------ */

export default function ProjectFloorPlans({
  eyebrow = 'FLOOR PLANS',
  title = 'Every plan,\ndrawn to scale.',
  description,
  groups,
}: FloorPlansData) {
  const [gi, setGi] = useState(0);
  const [pi, setPi] = useState(0);
  const [open, setOpen] = useState(false);

  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);

  const group = groups?.[gi];
  const plans = useMemo(() => group?.plans ?? [], [group]);
  const total = plans.length;
  const plan = plans[pi];

  /** unique sets (villa 01, villa 02 – 09 ...) with the index of their first sheet */
  const sets = useMemo(() => {
    const out: { name: string; index: number }[] = [];
    plans.forEach((p, i) => {
      if (p.set && !out.some((s) => s.name === p.set)) out.push({ name: p.set, index: i });
    });
    return out;
  }, [plans]);

  const selectGroup = (i: number) => {
    setGi(i);
    setPi(0);
  };

  const selectPlan = useCallback((i: number) => setPi(i), []);

  const step = useCallback(
    (d: number) => setPi((i) => Math.min(Math.max(i + d, 0), Math.max(total - 1, 0))),
    [total],
  );

  if (!groups?.length || !plan) return null;

  const details = [
    plan.bhk && ['TYPE', plan.bhk],
    plan.facing && ['FACING', plan.facing],
    plan.area && ['AREA', plan.area],
  ].filter(Boolean) as [string, string][];

  return (
    <section
      id="floor-plans"
      aria-label="Floor plans"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (open) return;
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      className="relative overflow-hidden bg-brand-navy py-16 text-white outline-none sm:py-24"
    >
      {/* ---- backdrop: concentric arcs + ghost sheet number ---- */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[62%] h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-gold/[0.12]" />
        <div className="absolute left-1/2 top-[62%] h-[1350px] w-[1350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]" />
        <div className="absolute left-1/2 top-[62%] h-[1800px] w-[1800px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]" />

        <span
          key={`${gi}-${pi}`}
          className="pj-rise absolute -left-2 top-24 select-none font-top-luxury text-[44vw] leading-none sm:top-16 lg:left-4 lg:text-[380px]"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1px rgba(216,154,91,0.22)',
          }}
        >
          {pad(pi + 1)}
        </span>
      </div>

      <div className="relative mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* ---- header ---- */}
        <div className="grid gap-6 lg:grid-cols-[1fr_0.6fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="pj-line h-px w-9 bg-brand-gold" />
              <p className="font-mono text-[8px] tracking-[0.3em] text-brand-gold">{eyebrow}</p>
            </div>

            <h2 className="max-w-[650px] whitespace-pre-line font-top-luxury text-4xl font-normal leading-[0.98] tracking-[-0.025em] sm:text-5xl lg:text-[62px]">
              {title}
            </h2>
          </div>

          {description && (
            <div className="lg:max-w-[330px] lg:justify-self-end">
              <div className="mb-3 h-px w-10 bg-brand-gold" />
              <p className="text-xs leading-[1.7] text-white/60">{description}</p>
            </div>
          )}
        </div>

        {/* ---- folder tabs ---- */}
        <div
          role="tablist"
          aria-label="Plan categories"
          className="mt-12 flex items-end overflow-x-auto border-b border-brand-gold/60 pl-1 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {groups.map((g, i) => {
            const active = i === gi;

            return (
              <button
                key={g.id}
                role="tab"
                aria-selected={active}
                onClick={() => selectGroup(i)}
                style={{ clipPath: 'polygon(0 100%, 9% 0, 91% 0, 100% 100%)' }}
                className={`relative -ml-3 shrink-0 px-9 pb-3 pt-3.5 text-left transition-colors duration-300 first:ml-0 sm:px-11 ${
                  active
                    ? 'z-10 bg-brand-gold text-brand-navy'
                    : 'bg-white/[0.06] text-white/60 hover:bg-white/[0.12] hover:text-white'
                }`}
              >
                <span className="flex items-baseline gap-2.5">
                  <span
                    className={`font-mono text-[8px] tracking-[0.15em] ${
                      active ? 'text-brand-navy/70' : 'text-brand-gold'
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="whitespace-nowrap text-sm tracking-wide">{g.label}</span>
                  <span
                    className={`font-mono text-[8px] ${
                      active ? 'text-brand-navy/60' : 'text-white/30'
                    }`}
                  >
                    {pad(g.plans.length)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ---- set chips (villa 01, villa 02 – 09 ...) ---- */}
        {sets.length > 1 && (
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {sets.map((s) => {
              const active = plan.set === s.name;

              return (
                <button
                  key={s.name}
                  onClick={() => selectPlan(s.index)}
                  className={`shrink-0 border px-3 py-1.5 font-mono text-[8px] tracking-[0.18em] transition-colors ${
                    active
                      ? 'border-brand-gold bg-brand-gold text-brand-navy'
                      : 'border-white/15 text-white/55 hover:border-brand-gold/60 hover:text-white'
                  }`}
                >
                  {s.name.toUpperCase()}
                </button>
              );
            })}
          </div>
        )}

        {/* ---- the fan of sheets ---- */}
        <div
          className="relative mt-6 h-[360px] touch-pan-y select-none overflow-hidden sm:h-[470px] lg:h-[580px]"
          onPointerDown={(e) => {
            swipeStart.current = e.clientX;
            swiped.current = false;
          }}
          onPointerUp={(e) => {
            if (swipeStart.current === null) return;
            const dx = e.clientX - swipeStart.current;
            swipeStart.current = null;
            if (Math.abs(dx) > 50) {
              swiped.current = true;
              step(dx < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
        >
          {plans.map((p, i) => {
            const o = i - pi;
            const a = Math.abs(o);
            const hidden = a > VISIBLE;
            const active = o === 0;

            return (
              <div
                key={`${p.image}-${i}`}
                role="button"
                tabIndex={active ? 0 : -1}
                aria-label={`${active ? 'Open' : 'Show'} ${p.set ? `${p.set} – ` : ''}${p.title}`}
                onClick={() => {
                  if (swiped.current) {
                    swiped.current = false;
                    return;
                  }
                  if (active) setOpen(true);
                  else selectPlan(i);
                }}
                onKeyDown={(e) => {
                  if (active && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setOpen(true);
                  }
                }}
                className={`group absolute inset-x-0 top-[3%] mx-auto h-[88%] w-[84%] bg-white motion-reduce:!transition-none sm:w-[74%] lg:w-[66%] lg:max-w-[820px] ${
                  active
                    ? 'cursor-zoom-in shadow-[0_45px_90px_-35px_rgba(0,0,0,0.75)]'
                    : 'cursor-pointer'
                }`}
                style={{
                  transformOrigin: '50% 240%',
                  transform: `rotate(${o * STEP}deg)`,
                  opacity: hidden ? 0 : 1 - a * 0.1,
                  zIndex: 50 - a,
                  pointerEvents: hidden ? 'none' : 'auto',
                  transition:
                    'transform 0.95s cubic-bezier(0.65, 0, 0.2, 1), opacity 0.6s ease',
                }}
              >
                {a <= 2 && (
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 700px, 84vw"
                    draggable={false}
                    className="pointer-events-none object-contain p-5 sm:p-8"
                  />
                )}

                {/* drawing border */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-2.5 border border-brand-navy/[0.12] sm:inset-3.5"
                />

                {/* sheet tag on the edge that peeks out */}
                <span
                  className={`absolute top-3 font-mono text-[8px] tracking-[0.2em] sm:top-4 ${
                    o > 0 ? 'right-4 sm:right-5' : 'left-4 sm:left-5'
                  } ${active ? 'text-brand-gold' : 'text-brand-navy/50'}`}
                >
                  {active ? `SHEET ${pad(i + 1)} / ${pad(total)}` : pad(i + 1)}
                </span>

                {/* depth shade */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-brand-navy transition-opacity duration-700"
                  style={{ opacity: Math.min(0.55, a * 0.2) }}
                />

                {active && (
                  <>
                    <span
                      aria-hidden
                      className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-brand-gold"
                    />
                    <span
                      aria-hidden
                      className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-brand-gold"
                    />
                    <span className="absolute bottom-3 right-3 flex items-center gap-2 bg-brand-navy px-3 py-2.5 font-mono text-[7px] tracking-[0.18em] text-white transition-colors group-hover:bg-brand-gold group-hover:text-brand-navy sm:bottom-4 sm:right-4">
                      <Expand />
                      VIEW FULL PLAN
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* ---- controls: prev · measuring-scale ruler · next ---- */}
        <div className="mt-6 flex items-center gap-3 sm:gap-6">
          <button
            onClick={() => step(-1)}
            disabled={pi === 0}
            aria-label="Previous plan"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy disabled:pointer-events-none disabled:opacity-25"
          >
            <Arrow dir="l" />
          </button>

          <div
            role="group"
            aria-label="Plan scale"
            className="flex min-w-0 flex-1 items-start gap-[3px]"
          >
            {plans.map((p, i) => {
              const active = i === pi;
              const major = i % 5 === 0;
              const setStart = !!p.set && p.set !== plans[i - 1]?.set;

              return (
                <button
                  key={`${p.image}-tick-${i}`}
                  onClick={() => selectPlan(i)}
                  aria-label={`Go to plan ${i + 1}: ${p.title}`}
                  aria-current={active}
                  className="group flex min-w-0 flex-1 flex-col items-center gap-1.5 pt-1"
                >
                  <span
                    className={`block transition-all duration-500 ${
                      active
                        ? 'h-9 w-[2px] bg-brand-gold'
                        : setStart
                          ? 'h-6 w-px bg-brand-gold/70'
                          : major
                            ? 'h-5 w-px bg-white/45 group-hover:bg-brand-gold'
                            : 'h-3 w-px bg-white/20 group-hover:h-5 group-hover:bg-brand-gold/70'
                    }`}
                  />
                  <span
                    className={`font-mono text-[7px] leading-none transition-colors ${
                      active
                        ? 'text-brand-gold'
                        : major
                          ? 'text-white/35'
                          : 'text-transparent'
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => step(1)}
            disabled={pi === total - 1}
            aria-label="Next plan"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:border-brand-gold hover:bg-brand-gold hover:text-brand-navy disabled:pointer-events-none disabled:opacity-25"
          >
            <Arrow dir="r" />
          </button>
        </div>

        {/* ---- architect's title block ---- */}
        <div
          key={`${gi}-${pi}`}
          className="pj-rise mt-8 grid grid-cols-2 gap-px border border-white/15 bg-white/15 md:grid-cols-[1.6fr_0.8fr_1fr]"
        >
          <div className="col-span-2 bg-brand-navy p-5 md:col-span-1">
            <p className="font-mono text-[7px] tracking-[0.3em] text-brand-gold">
              {(plan.set ?? group.label).toUpperCase()}
            </p>
            <h3 className="mt-2 font-top-luxury text-2xl font-normal leading-none tracking-[-0.01em] sm:text-[32px]">
              {plan.title}
            </h3>
          </div>

          <div className="bg-brand-navy p-5">
            <p className="font-mono text-[7px] tracking-[0.3em] text-brand-gold">SHEET</p>
            <p className="mt-2 font-top-luxury text-2xl leading-none">
              {pad(pi + 1)}
              <span className="text-sm text-white/35"> / {pad(total)}</span>
            </p>
          </div>

          <div className="bg-brand-navy p-5">
            <p className="font-mono text-[7px] tracking-[0.3em] text-brand-gold">
              {details.length ? 'DETAILS' : 'CATEGORY'}
            </p>

            {details.length ? (
              <ul className="mt-2 space-y-1">
                {details.map(([k, v]) => (
                  <li key={k} className="flex items-baseline justify-between gap-3 text-xs">
                    <span className="font-mono text-[7px] tracking-[0.2em] text-white/40">{k}</span>
                    <span className="text-white/85">{v}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-white/85">
                {group.label}
                {group.caption && (
                  <span className="mt-0.5 block text-[10px] text-white/40">{group.caption}</span>
                )}
              </p>
            )}
          </div>
        </div>

        <p className="mt-4 text-[9px] leading-relaxed text-white/35">
          Plans are indicative and subject to architectural and statutory revisions.
        </p>
      </div>

      {open && (
        <Lightbox
          plans={plans}
          index={pi}
          setIndex={selectPlan}
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  );
}
