'use client';

import { useEffect, useRef, useState } from 'react';

export type SpecRow = {
  label: string;
  /** Single value, or a list (rendered as bullets) */
  value?: string | string[];
  /** Comparison tables only: one value per column */
  values?: string[];
};

export type SpecCategory = {
  title: string;
  /** If set, the category renders as a comparison table, e.g. ["Villas", "Town Houses"] */
  columns?: string[];
  rows: SpecRow[];
};

export type SpecGroup = {
  label: string;
  categories: SpecCategory[];
};

export interface ProjectSpecificationsProps {
  eyebrow?: string;
  title?: string;
  groups: SpecGroup[];
}

const LABEL = 'text-[10px] font-medium tracking-[0.18em] text-white/60 uppercase md:text-[11px]';

function Value({ v }: { v: string | string[] }) {
  if (Array.isArray(v)) {
    return (
      <ul className="space-y-1.5">
        {v.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#f6c77a]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (v.trim() === '-') return <span className="text-white/30">—</span>;
  return <>{v}</>;
}

export default function ProjectSpecifications({
  eyebrow = 'SPECIFICATIONS',
  title = 'Built with intent.',
  groups,
}: ProjectSpecificationsProps) {
  const [groupIdx, setGroupIdx] = useState(0);
  const [catIdx, setCatIdx] = useState(0);
  const [inView, setInView] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const group = groups[groupIdx];
  const total = group.categories.length;
  const safeIdx = Math.min(catIdx, total - 1);
  const cat = group.categories[safeIdx];
  const isCompare = Boolean(cat.columns?.length);

  // Reveal when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Keep the active mobile chip centred (scrolls only the chip strip, never the page)
  useEffect(() => {
    const box = chipsRef.current;
    const chip = chipRefs.current[safeIdx];
    if (!box || !chip) return;
    box.scrollTo({
      left: chip.offsetLeft - box.clientWidth / 2 + chip.clientWidth / 2,
      behavior: 'smooth',
    });
  }, [safeIdx, groupIdx]);

  const go = (i: number) => setCatIdx(Math.max(0, Math.min(total - 1, i)));

  const switchGroup = (i: number) => {
    setGroupIdx(i);
    setCatIdx(0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      go(safeIdx + 1);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(safeIdx - 1);
    }
  };

  const reveal = (delay: number) => ({
    className: `transition-all duration-1000 ease-out ${
      inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  const num = (n: number) => String(n).padStart(2, '0');
  const panelKey = `${groupIdx}-${safeIdx}`;
  const colsVar = isCompare
    ? `0.9fr ${'1.25fr '.repeat(cat.columns!.length)}`.trim()
    : '0.8fr 1.4fr';

  return (
    <section
      ref={sectionRef}
      className="bg-brand-navy relative w-full overflow-hidden text-[#f4f1ea]"
    >
      <style>{`
        @keyframes sp-rise {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes sp-clip {
          from { clip-path: inset(0 100% 0 0); }
          to   { clip-path: inset(0 0 0 0); }
        }
        @keyframes sp-ghost {
          from { opacity: 0; transform: translateX(40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes sp-line {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes sp-drift-a {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(40px,30px) scale(1.08); }
        }
        @keyframes sp-drift-b {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(-50px,-24px) scale(1.12); }
        }
        .sp-rise  { opacity: 0; animation: sp-rise .6s cubic-bezier(.2,.7,.2,1) forwards; }
        .sp-clip  { animation: sp-clip .9s cubic-bezier(.65,0,.35,1) both; }
        .sp-ghost { animation: sp-ghost 1s cubic-bezier(.2,.7,.2,1) both; }
        .sp-line  { transform-origin: left; animation: sp-line .9s cubic-bezier(.65,0,.35,1) .1s both; }
        .sp-drift-a { animation: sp-drift-a 16s ease-in-out infinite; }
        .sp-drift-b { animation: sp-drift-b 20s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .sp-rise, .sp-clip, .sp-ghost, .sp-line, .sp-drift-a, .sp-drift-b { animation: none !important; opacity: 1 !important; }
        }
      `}</style>

      {/* background: soft gradient + slowly drifting glows (no grid / boxes) */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#102244_0%,#0b1930_45%,#08121f_100%)]" />
      <div className="sp-drift-a pointer-events-none absolute -top-40 -right-32 h-140 w-140 rounded-full bg-[#f6c77a]/[0.14] blur-[120px]" />
      <div className="sp-drift-b pointer-events-none absolute -bottom-48 -left-40 h-155 w-155 rounded-full bg-[#2f5fa8]/30 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_60%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-6 py-14 md:px-12 md:py-16">
        {/* HEADER */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              className={`text-[10px] font-medium tracking-[0.22em] text-white/65 uppercase md:text-[11px] ${reveal(100).className}`}
              style={reveal(100).style}
            >
              {eyebrow}
            </p>
            <h2
              className={`mt-4 text-[38px] leading-[1.02] font-light tracking-[-0.045em] whitespace-pre-line text-white sm:text-[48px] lg:text-[56px] ${reveal(250).className}`}
              style={reveal(250).style}
            >
              {title}
            </h2>
          </div>

          {/* group toggle */}
          {groups.length > 1 && (
            <div className={reveal(400).className} style={reveal(400).style}>
              <div
                className="relative grid rounded-full bg-white/[0.07] p-1 backdrop-blur"
                style={{
                  gridTemplateColumns: `repeat(${groups.length}, minmax(0, 1fr))`,
                }}
              >
                <span
                  className="absolute top-1 bottom-1 left-1 rounded-full bg-[#f6c77a] transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)]"
                  style={{
                    width: `calc((100% - 0.5rem) / ${groups.length})`,
                    transform: `translateX(${groupIdx * 100}%)`,
                  }}
                />
                {groups.map((g, i) => (
                  <button
                    key={g.label}
                    onClick={() => switchGroup(i)}
                    className={`relative z-10 rounded-full px-5 py-2.5 text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-500 md:px-7 md:text-[11px] ${
                      i === groupIdx ? 'text-[#0d1c35]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* MOBILE CHIPS */}
        <div
          ref={chipsRef}
          className={`mt-7 flex scrollbar-none gap-2 overflow-x-auto pb-2 lg:hidden [&::-webkit-scrollbar]:hidden ${reveal(500).className}`}
          style={reveal(500).style}
        >
          {group.categories.map((c, i) => (
            <button
              key={c.title}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              onClick={() => go(i)}
              className={`shrink-0 rounded-full px-4 py-2 text-[10px] font-medium tracking-[0.14em] uppercase transition-all duration-500 ${
                i === safeIdx ? 'bg-[#f6c77a] text-[#0d1c35]' : 'bg-white/8 text-white/70'
              }`}
            >
              {num(i + 1)} · {c.title}
            </button>
          ))}
        </div>

        {/* BODY */}
        <div className="mt-7 grid gap-8 lg:mt-10 lg:grid-cols-[280px_1fr] lg:gap-14">
          {/* DESKTOP INDEX */}
          <nav
            className={`hidden self-start lg:sticky lg:top-24 lg:block ${reveal(550).className}`}
            style={reveal(550).style}
            onKeyDown={onKeyDown}
            aria-label="Specification categories"
          >
            <ul className="border-l border-white/15">
              {group.categories.map((c, i) => {
                const active = i === safeIdx;
                return (
                  <li key={c.title}>
                    <button
                      onClick={() => go(i)}
                      className="group relative flex w-full items-baseline gap-4 py-2.5 pr-2 pl-6 text-left"
                    >
                      <span
                        className={`absolute top-0 -left-px h-full w-0.5 origin-top bg-[#f6c77a] transition-transform duration-500 ${
                          active ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50'
                        }`}
                      />
                      <span
                        className={`text-[11px] tracking-[0.12em] tabular-nums transition-colors duration-500 ${
                          active ? 'text-[#f6c77a]' : 'text-white/40'
                        }`}
                      >
                        {num(i + 1)}
                      </span>
                      <span
                        className={`text-[12.5px] font-medium tracking-[0.12em] uppercase transition-all duration-500 ${
                          active
                            ? 'translate-x-1 text-white'
                            : 'text-white/60 group-hover:translate-x-1 group-hover:text-white/90'
                        }`}
                      >
                        {c.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* DETAIL PANEL */}
          <div className={`relative min-w-0 ${reveal(650).className}`} style={reveal(650).style}>
            {/* ghost number */}
            <span
              key={`ghost-${panelKey}`}
              className="sp-ghost pointer-events-none absolute -top-4 right-0 text-[110px] leading-none font-light tracking-[-0.06em] text-transparent select-none md:-top-8 md:text-[190px]"
              style={{ WebkitTextStroke: '1px rgba(244,241,234,0.1)' }}
              aria-hidden
            >
              {num(safeIdx + 1)}
            </span>

            <div key={panelKey} className="relative">
              {/* title */}
              <div className="mb-6 md:mb-8">
                <p className={`${LABEL} sp-rise`} style={{ animationDelay: '0ms' }}>
                  {group.label} · {num(safeIdx + 1)} / {num(total)}
                </p>
                <h3 className="sp-clip mt-3 text-[30px] leading-[1.05] font-light tracking-[-0.035em] text-white md:text-[40px]">
                  {cat.title}
                </h3>
                <div className="sp-line mt-4 h-px w-24 bg-[#f6c77a]" />
              </div>

              {/* comparison header */}
              {isCompare && (
                <div
                  className="sp-rise hidden gap-x-8 border-b border-white/20 pb-3 md:grid md:grid-cols-(--cols)"
                  style={
                    {
                      '--cols': colsVar,
                      animationDelay: '120ms',
                    } as React.CSSProperties
                  }
                >
                  <span className={LABEL}>Feature</span>
                  {cat.columns!.map((c) => (
                    <span
                      key={c}
                      className="text-[11px] font-semibold tracking-[0.18em] text-[#f6c77a] uppercase"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {/* rows */}
              <div>
                {cat.rows.map((row, i) => (
                  <div
                    key={`${row.label}-${i}`}
                    className="sp-rise group relative grid gap-x-8 gap-y-1.5 border-b border-white/12 py-3.5 after:absolute after:-bottom-px after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#f6c77a] after:transition-transform after:duration-700 hover:after:scale-x-100 md:grid-cols-(--cols) md:py-3"
                    style={
                      {
                        '--cols': colsVar,
                        animationDelay: `${160 + i * 45}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <p className="text-[13px] font-medium tracking-[0.03em] text-white/65 transition-colors duration-500 group-hover:text-white md:text-[14px]">
                      {row.label}
                    </p>

                    {isCompare ? (
                      row.values?.map((v, vi) => (
                        <div
                          key={vi}
                          className="text-[15px] leading-relaxed font-light text-white/95 md:text-[15.5px]"
                        >
                          <span className="mb-1 block text-[9px] font-semibold tracking-[0.18em] text-[#f6c77a]/85 uppercase md:hidden">
                            {cat.columns![vi]}
                          </span>
                          <Value v={v} />
                        </div>
                      ))
                    ) : (
                      <div className="text-[15px] leading-relaxed font-light text-white/95 md:text-[15.5px]">
                        {row.value !== undefined && <Value v={row.value} />}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* controls */}
            <div className="mt-8 flex items-center gap-5">
              <button
                onClick={() => go(safeIdx - 1)}
                disabled={safeIdx === 0}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-white/85 transition-all duration-300 hover:-translate-x-0.5 hover:bg-[#f6c77a] hover:text-[#0d1c35] disabled:pointer-events-none disabled:opacity-25"
                aria-label="Previous category"
              >
                ←
              </button>
              <div className="relative h-px flex-1 bg-white/15">
                <span
                  className="absolute top-0 left-0 h-px bg-[#f6c77a] transition-all duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
                  style={{ width: `${((safeIdx + 1) / total) * 100}%` }}
                />
              </div>
              <button
                onClick={() => go(safeIdx + 1)}
                disabled={safeIdx === total - 1}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-white/85 transition-all duration-300 hover:translate-x-0.5 hover:bg-[#f6c77a] hover:text-[#0d1c35] disabled:pointer-events-none disabled:opacity-25"
                aria-label="Next category"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
