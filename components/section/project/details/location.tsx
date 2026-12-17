'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Landmark,
  Maximize2,
  MapPin,
  Route,
  ShoppingBag,
  Stethoscope,
  X,
  type LucideIcon,
} from 'lucide-react';

type NeighbourhoodItem = { text: string; distance?: string };
type NeighbourhoodGroup = { title: string; note?: string; items: NeighbourhoodItem[] };
type NeighbourhoodFact = { value: string; label: string };

interface ProjectNeighbourhoodProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  locationLabel?: string;
  locationHref?: string;
  mapImage?: string;
  mapImageAlt?: string;
  mapEmbedUrl?: string;
  quickFacts?: NeighbourhoodFact[];
  advantages?: NeighbourhoodGroup[];
}

const ease = [0.22, 1, 0.36, 1] as const;
const expoOut = [0.16, 1, 0.3, 1] as const;
const label = 'font-secondary text-[8px] font-medium uppercase tracking-[0.2em] md:text-[9px]';

/* ---------- helpers ---------- */

function iconFor(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes('school')) return GraduationCap;
  if (t.includes('college')) return Landmark;
  if (t.includes('hospital')) return Stethoscope;
  if (t.includes('it park') || t.includes('tech')) return Briefcase;
  if (t.includes('shopping') || t.includes('dining')) return ShoppingBag;
  if (t.includes('connect')) return Route;
  return MapPin;
}

const shortTitle = (t: string) => t.replace(/^top\s+/i, '');

function parseDistance(d?: string): { v: number; kind: 'dist' | 'time' } | null {
  if (!d) return null;
  const nums = d.match(/\d+(?:\.\d+)?/g);
  if (!nums) return null;
  const v = Math.max(...nums.map(Number));
  const s = d.toLowerCase();
  if (/\bkm\b/.test(s)) return { v, kind: 'dist' };
  if (/\bm\b/.test(s)) return { v: v / 1000, kind: 'dist' };
  if (/min/.test(s)) return { v, kind: 'time' };
  return null;
}

/* ---------- count-up (keeps units, ranges and decimals) ---------- */

function CountUp({
  value,
  duration = 1.6,
  delay = 0,
  reduce,
}: {
  value: string;
  duration?: number;
  delay?: number;
  reduce: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [p, setP] = useState(reduce ? 1 : 0);

  // "5–10 min" -> ["", "5", "–", "10", " min"]; odd indexes are numbers
  const parts = useMemo(() => value.split(/(\d+(?:\.\d+)?)/g), [value]);

  useEffect(() => {
    if (reduce) {
      setP(1);
      return;
    }
    if (!inView) return;
    const controls = animate(0, 1, { duration, delay, ease: expoOut, onUpdate: setP });
    return () => controls.stop();
  }, [inView, reduce, duration, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        const decimals = part.split('.')[1]?.length ?? 0;
        return (parseFloat(part) * p).toFixed(decimals);
      })}
    </span>
  );
}

/* ---------- section ---------- */

export default function ProjectNeighbourhood({
  eyebrow = 'THE NEIGHBOURHOOD',
  title,
  description,
  locationLabel,
  locationHref,
  mapImage,
  mapImageAlt = 'Project location map',
  mapEmbedUrl,
  quickFacts,
  advantages,
}: ProjectNeighbourhoodProps) {
  const reduce = useReducedMotion() ?? false;

  const groups = useMemo(() => (advantages ?? []).filter((g) => g.items?.length > 0), [advantages]);
  const facts = quickFacts ?? [];

  const hasMap = Boolean(mapImage || mapEmbedUrl);
  const hasBoth = Boolean(mapImage && mapEmbedUrl);
  const hasAdvantages = groups.length > 0;

  const [view, setView] = useState<'image' | 'live'>(mapImage ? 'image' : 'live');
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  const activeGroup = groups[Math.min(active, Math.max(groups.length - 1, 0))];

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  const { rows, nearest } = useMemo(() => {
    if (!activeGroup)
      return { rows: [], nearest: null as null | { text: string; distance: string } };

    const parsed = activeGroup.items.map((item) => ({ item, p: parseDistance(item.distance) }));
    const firstKind = parsed.find((r) => r.p)?.p?.kind;
    const comparable = parsed.filter((r) => r.p && r.p.kind === firstKind);
    const max = Math.max(...comparable.map((r) => r.p!.v), 0);

    const rows = parsed.map(({ item, p }) => ({
      item,
      ratio: p && p.kind === firstKind && max > 0 ? Math.max(0.08, Math.sqrt(p.v / max)) : null,
    }));

    const closest = [...comparable].sort((a, b) => a.p!.v - b.p!.v)[0];
    return {
      rows,
      nearest: closest?.item.distance
        ? { text: closest.item.text, distance: closest.item.distance }
        : null,
    };
  }, [activeGroup]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === 'ArrowRight') setActive((i + 1) % groups.length);
    if (e.key === 'ArrowLeft') setActive((i - 1 + groups.length) % groups.length);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white px-6 py-16 text-[#071a38] md:px-12 md:py-24 lg:px-11.5 lg:py-20.5">
      <div
        aria-hidden
        className="h-1054w-105nded-full bg-[#bd8b55]/8-[110px] pointer-events-none absolute -top-40 -right-40"
      />

      <div className="relative mx-auto flex w-full max-w-380 flex-col">
        {/* HEADER */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease }}
          className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20"
        >
          <div>
            {eyebrow && (
              <p className={`${label} flex items-center gap-3 text-[#071a38]/75`}>
                <span className="h-px w-8 bg-[#bd8b55]" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-primary mt-8 max-w-180 text-[42px] leading-[1.02] font-light tracking-[-0.045em] whitespace-pre-line sm:text-[50px] md:mt-9 md:text-[58px] lg:text-[62px]">
                {title}
              </h2>
            )}
          </div>

          {description && (
            <div className="md:pt-10.75">
              <p className="font-secondary max-w-110 text-[12px] leading-[1.6] font-light text-[#071a38]/90 md:text-[13px]">
                {description}
              </p>
            </div>
          )}
        </motion.div>

        {/* QUICK FACTS (count-up) */}
        {facts.length > 0 && (
          <motion.dl
            initial={reduce ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-20 md:grid-cols-4 md:gap-x-10"
          >
            {facts.map((fact, i) => (
              <motion.div
                key={`${fact.value}-${fact.label}`}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
                }}
                className="relative pt-4"
              >
                <span className="absolute top-0 left-0 h-px w-full bg-[#071a38]/20" />
                <motion.span
                  aria-hidden
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease }}
                  style={{ originX: 0 }}
                  className="absolute top-0 left-0 h-px w-12 bg-[#bd8b55]"
                />
                <dt className="font-primary text-[30px] leading-none font-light tracking-[-0.04em] md:text-[38px]">
                  <CountUp value={fact.value} duration={2} delay={0.2 + i * 0.12} reduce={reduce} />
                </dt>
                <dd className={`${label} mt-3 max-w-50 leading-[1.7] text-[#071a38]/70`}>
                  {fact.label}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        )}

        {/* MAP + EXPLORER */}
        {(hasMap || hasAdvantages) && (
          <div
            className={`mt-14 grid grid-cols-1 gap-10 md:mt-20 ${
              hasMap && hasAdvantages ? 'lg:grid-cols-[1fr_1fr] lg:gap-14' : ''
            }`}
          >
            {/* ---------- MAP CARD ---------- */}
            {hasMap && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 1, ease }}
                className="flex flex-col self-start overflow-hidden rounded-[22px] border border-[#071a38]/15 bg-white shadow-[0_30px_70px_-35px_rgba(7,26,56,0.45)] lg:sticky lg:top-28"
              >
                {/* toolbar (kept off the image so nothing is covered) */}
                <div className="flex items-center justify-between gap-3 border-b border-[#071a38]/10 bg-[#fbfaf8] px-4 py-3">
                  {hasBoth ? (
                    <div
                      role="tablist"
                      aria-label="Map view"
                      className="relative flex rounded-full border border-[#071a38]/12 bg-white p-1"
                    >
                      {(
                        [
                          ['image', 'LOCATION MAP'],
                          ['live', 'LIVE MAP'],
                        ] as const
                      ).map(([key, text]) => (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={view === key}
                          onClick={() => setView(key)}
                          className={`${label} relative rounded-full px-4 py-2.5 transition-colors duration-300 ${
                            view === key
                              ? 'text-[#eee8de]'
                              : 'text-[#071a38]/65 hover:text-[#071a38]'
                          }`}
                        >
                          {view === key && (
                            <motion.span
                              layoutId="nb-map-pill"
                              transition={{ duration: 0.45, ease }}
                              className="absolute inset-0 rounded-full bg-[#071a38]"
                            />
                          )}
                          <span className="relative">{text}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className={`${label} text-[#071a38]/70`}>
                      {view === 'image' ? 'LOCATION MAP' : 'LIVE MAP'}
                    </p>
                  )}

                  {view === 'image' && mapImage && (
                    <button
                      type="button"
                      onClick={() => setZoom(true)}
                      aria-label="Enlarge map"
                      className={`${label} group inline-flex items-center gap-2 rounded-full border border-[#071a38]/15 px-3.5 py-2.5 text-[#071a38]/75 transition-colors duration-300 hover:border-[#071a38] hover:bg-[#071a38] hover:text-[#eee8de]`}
                    >
                      <Maximize2 size={12} />
                      ENLARGE
                    </button>
                  )}
                </div>

                {/* the whole image, never cropped */}
                <div className="relative bg-[#f4f1ea]">
                  {view === 'image' && mapImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={mapImage}
                      alt={mapImageAlt}
                      loading="lazy"
                      className="block h-auto w-full"
                    />
                  ) : mapEmbedUrl ? (
                    <iframe
                      src={mapEmbedUrl}
                      title={mapImageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="block aspect-4/3 min-h-95 w-full border-0"
                    />
                  ) : null}
                </div>

                {(locationLabel || locationHref) && (
                  <div className="flex flex-col gap-3 bg-[#071a38] px-5 py-4 text-[#eee8de] sm:flex-row sm:items-center sm:justify-between">
                    {locationLabel && (
                      <p className={`${label} flex items-center gap-3`}>
                        <span className="relative flex h-2 w-2">
                          {!reduce && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#bd8b55] opacity-70" />
                          )}
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#bd8b55]" />
                        </span>
                        {locationLabel}
                      </p>
                    )}
                    {locationHref && (
                      <a
                        href={locationHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${label} group inline-flex items-center gap-1.5 text-[#eee8de]/75 transition-colors duration-300 hover:text-[#eee8de]`}
                      >
                        VIEW PROJECT LOCATION
                        <ArrowUpRight
                          size={12}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* ---------- EXPLORER ---------- */}
            {hasAdvantages && activeGroup && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 1, delay: 0.1, ease }}
                className="flex min-w-0 flex-col"
              >
                <p className={`${label} flex items-center gap-3 text-[#071a38]/75`}>
                  <span className="h-px w-8 bg-[#bd8b55]" />
                  LOCATION ADVANTAGES
                </p>

                {/* tab tiles: always one clean row */}
                <div
                  role="tablist"
                  aria-label="Location advantage categories"
                  className="mt-6 flex scrollbar-none gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden"
                >
                  {groups.map((group, i) => {
                    const selected = i === active;
                    const Icon = iconFor(group.title);
                    return (
                      <button
                        key={group.title}
                        type="button"
                        role="tab"
                        id={`nb-tab-${i}`}
                        aria-selected={selected}
                        aria-controls="nb-panel"
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActive(i)}
                        onKeyDown={(e) => onTabKey(e, i)}
                        className="group relative min-w-23 flex-1 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071a38]"
                      >
                        {selected && (
                          <motion.span
                            layoutId="nb-tile"
                            transition={{ duration: 0.5, ease }}
                            className="absolute inset-0 rounded-2xl bg-[#071a38] shadow-[0_16px_34px_-14px_rgba(7,26,56,0.65)]"
                          />
                        )}
                        <span
                          className={`relative flex h-full flex-col items-center justify-start gap-2.5 rounded-2xl border px-2 py-4 text-center transition-colors duration-300 ${
                            selected
                              ? 'border-transparent'
                              : 'border-[#071a38]/12 bg-[#fbfaf8] group-hover:border-[#071a38]/35'
                          }`}
                        >
                          <span
                            className={`grid h-9 w-9 place-items-center rounded-full transition-colors duration-300 ${
                              selected
                                ? 'bg-[#bd8b55] text-[#071a38]'
                                : 'bg-[#071a38]/6 text-[#071a38]/70 group-hover:text-[#071a38]'
                            }`}
                          >
                            <Icon size={16} strokeWidth={1.6} />
                          </span>
                          <span
                            className={`${label} leading-normal transition-colors duration-300 ${
                              selected
                                ? 'text-[#eee8de]'
                                : 'text-[#071a38]/65 group-hover:text-[#071a38]'
                            }`}
                          >
                            {shortTitle(group.title)}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* panel */}
                <div
                  id="nb-panel"
                  role="tabpanel"
                  aria-labelledby={`nb-tab-${active}`}
                  className="relative mt-4 overflow-hidden rounded-[22px] border border-[#071a38]/12 bg-[#fbfaf8] p-5 shadow-[0_30px_70px_-40px_rgba(7,26,56,0.4)] md:p-7"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-[#bd8b55] to-transparent"
                  />

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeGroup.title}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      {/* head */}
                      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#071a38]/12 pb-5">
                        <div>
                          <h3 className="font-primary text-[26px] leading-none font-light tracking-[-0.035em] md:text-[30px]">
                            {activeGroup.title}
                          </h3>
                          <p
                            className={`${label} mt-3 flex flex-wrap items-center gap-2 text-[#071a38]/55`}
                          >
                            <span className="tabular-nums">
                              {String(activeGroup.items.length).padStart(2, '0')} PLACES
                            </span>
                            {activeGroup.note && (
                              <span className="inline-flex items-center gap-2 rounded-full bg-[#bd8b55]/12 px-3 py-1.5 text-[#8a5f33]">
                                <Route size={11} />
                                {activeGroup.note}
                              </span>
                            )}
                          </p>
                        </div>

                        {nearest && (
                          <div className="max-w-57.5 text-right">
                            <p className={`${label} text-[#071a38]/55`}>NEAREST</p>
                            <p className="font-primary mt-1 text-[28px] leading-none font-light tracking-[-0.035em] text-[#bd8b55]">
                              <CountUp value={nearest.distance} duration={1.4} reduce={reduce} />
                            </p>
                            <p className="font-secondary mt-1 text-[11px] leading-snug text-[#071a38]/65">
                              {nearest.text}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* metro-line list */}
                      <ol className="relative mt-6 pl-10">
                        <motion.span
                          aria-hidden
                          initial={reduce ? false : { scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ duration: 1.2, ease }}
                          style={{ originY: 0 }}
                          className="absolute top-3 bottom-3 left-2.75 w-px bg-linear-to-b from-[#bd8b55] via-[#071a38]/25 to-transparent"
                        />

                        {/* origin */}
                        <li className="relative pb-6">
                          <span className="absolute top-0 -left-10 grid h-6 w-6 place-items-center rounded-full bg-[#bd8b55] text-[#071a38] shadow-[0_0_0_5px_rgba(189,139,85,0.2)]">
                            <MapPin size={12} strokeWidth={2} />
                          </span>
                          <span className={`${label} text-[#071a38]/60`}>
                            {locationLabel
                              ? `FROM THE PROJECT · ${locationLabel}`
                              : 'FROM THE PROJECT'}
                          </span>
                        </li>

                        {rows.map(({ item, ratio }, i) => (
                          <motion.li
                            key={`${item.text}-${i}`}
                            initial={reduce ? false : { opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.08 + 0.06 * i, ease }}
                            className="group relative pb-6 last:pb-0"
                          >
                            <span className="absolute top-0.75 -left-10 grid h-6 w-6 place-items-center rounded-full border border-[#071a38]/20 bg-white transition-colors duration-300 group-hover:border-[#bd8b55]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#bd8b55] transition-transform duration-300 group-hover:scale-150" />
                            </span>

                            <div className="flex items-baseline justify-between gap-5">
                              <span className="font-secondary text-[12px] leading-[1.65] font-light text-[#071a38]/90 transition-colors duration-300 group-hover:text-[#071a38] md:text-[13px]">
                                {item.text}
                              </span>

                              {item.distance && (
                                <span className="font-primary shrink-0 text-[17px] font-light tracking-[-0.02em] whitespace-nowrap md:text-[20px]">
                                  <CountUp
                                    value={item.distance}
                                    duration={1.5}
                                    delay={0.15 + 0.07 * i}
                                    reduce={reduce}
                                  />
                                </span>
                              )}
                            </div>

                            {ratio !== null && (
                              <div className="mt-2.5 h-0.75 w-full overflow-hidden rounded-full bg-[#071a38]/[0.07]">
                                <motion.span
                                  initial={reduce ? false : { scaleX: 0 }}
                                  animate={{ scaleX: ratio }}
                                  transition={{ duration: 1.1, delay: 0.15 + 0.07 * i, ease }}
                                  style={{ originX: 0 }}
                                  className="block h-full w-full rounded-full bg-linear-to-r from-[#bd8b55] to-[#071a38]"
                                />
                              </div>
                            )}
                          </motion.li>
                        ))}
                      </ol>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {!hasMap && locationHref && (
                  <a
                    href={locationHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${label} mt-8 inline-flex items-center gap-1.5 self-start text-[#071a38]/70 transition-colors duration-300 hover:text-[#071a38]`}
                  >
                    VIEW PROJECT LOCATION
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </motion.div>
            )}
          </div>
        )}

        {/* TEXT-ONLY FALLBACK */}
        {!hasMap && !hasAdvantages && (locationLabel || locationHref) && (
          <div className="mt-16 flex flex-col gap-7 md:mt-24 md:flex-row md:items-end md:justify-between">
            {locationLabel && <p className={`${label} text-[#071a38]/70`}>{locationLabel}</p>}
            {locationHref && (
              <a
                href={locationHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${label} text-[#071a38]/70 transition-colors duration-300 hover:text-[#071a38]`}
              >
                VIEW PROJECT LOCATION ↗
              </a>
            )}
          </div>
        )}
      </div>

      {/* MAP LIGHTBOX */}
      <AnimatePresence>
        {zoom && mapImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setZoom(false)}
            role="dialog"
            aria-modal="true"
            aria-label={mapImageAlt}
            className="fixed inset-0 z-100 grid place-items-center bg-[#071a38]/90 p-4 backdrop-blur-md md:p-10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              initial={reduce ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              src={mapImage}
              alt={mapImageAlt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[95vw] rounded-2xl bg-[#f4f1ea] object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setZoom(false)}
              aria-label="Close map"
              className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-xl transition-colors hover:bg-white hover:text-[#071a38]"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
