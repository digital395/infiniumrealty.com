'use client';

import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ease = [0.22, 1, 0.36, 1] as const;

type ProjectStatus = 'ONGOING' | 'UPCOMING' | 'COMPLETED';
type Status = 'ALL' | ProjectStatus;

export interface Project {
  readonly id: number;
  readonly status: ProjectStatus;
  readonly propertyType: string;
  readonly location: string;
  readonly title: string;
  readonly specification: string;
  readonly image: string;
  readonly href: string;
}

interface ProjectCollectionProps {
  data: {
    eyebrow: string;
    title: string;
    description: string;
    tabs: { all: string; ongoing: string; upcoming: string; completed: string };
    filter: { label: string; all: string; ongoing: string; upcoming: string; completed: string };
    emptyState: string;
    discoverLabel: string;
    items: readonly Project[];
  };
}

interface Option {
  value: Status;
  label: string;
}

/* ------------------------------- Tabs ----------------------------------- */

/** Equal-width tabs; the navy indicator slides with a CSS transform (no layout animation) */
function ProjectTabs({
  tabs,
  active,
  onChange,
}: {
  tabs: Option[];
  active: Status;
  onChange: (value: Status) => void;
}) {
  const index = Math.max(
    0,
    tabs.findIndex((tab) => tab.value === active),
  );

  return (
    <div
      role="tablist"
      className="relative grid auto-cols-fr grid-flow-col border border-[#d6ccc5] bg-[#eee5de]/70"
    >
      <span
        aria-hidden="true"
        className="bg-brand-navy border-brand-gold pointer-events-none absolute inset-y-0 left-0 border-b-[3px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ width: `${100 / tabs.length}%`, transform: `translateX(${index * 100}%)` }}
      />

      {tabs.map((tab) => {
        const isActive = active === tab.value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.value)}
            className={`font-secondary focus-visible:ring-brand-gold relative z-10 h-13.5 min-w-43.75 border-r border-[#d6ccc5] px-6 text-[11px] font-medium tracking-[0.09em] uppercase transition-colors duration-300 outline-none last:border-r-0 focus-visible:ring-2 focus-visible:ring-inset ${
              isActive ? 'text-white' : 'text-brand-navy hover:bg-white'
            } 2xl:h-[60.5px] 2xl:px-[26.9px] 2xl:text-[12.3px] min-[120rem]:h-[71.8px] min-[120rem]:px-[31.9px] min-[120rem]:text-[14.6px] min-[160rem]:h-[90.2px] min-[160rem]:px-[40.1px] min-[160rem]:text-[18.4px]`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------ Filter ---------------------------------- */

function FilterDropdown({
  label,
  options,
  selected,
  open,
  onToggle,
  onChange,
  reduce,
  mobile = false,
}: {
  label: string;
  options: Option[];
  selected: Status;
  open: boolean;
  onToggle: () => void;
  onChange: (value: Status) => void;
  reduce: boolean;
  mobile?: boolean;
}) {
  return (
    <div className="relative" data-filter-root>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={
          mobile
            ? `font-secondary flex h-11 items-center gap-3 px-4 text-[9px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 active:scale-95 ${
                open ? 'bg-brand-navy text-white' : 'text-brand-navy bg-[#f7f4f1]'
              } 2xl:h-[49.3px] 2xl:gap-[13.4px] 2xl:px-[17.9px] 2xl:text-[10.1px] min-[120rem]:h-[58.5px] min-[120rem]:gap-4 min-[120rem]:px-[21.3px] min-[120rem]:text-[12px] min-[160rem]:h-[73.5px] min-[160rem]:gap-5 min-[160rem]:px-[26.7px] min-[160rem]:text-[15px]`
            : 'group border-brand-navy/25 font-secondary text-brand-navy hover:border-brand-navy hover:bg-brand-navy flex h-13.5 w-47.5 items-center justify-between gap-8 border bg-transparent px-7 text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:text-white 2xl:h-[60.5px] 2xl:w-[212.8px] 2xl:gap-[35.8px] 2xl:px-[31.4px] 2xl:text-[12.3px] min-[120rem]:h-[71.8px] min-[120rem]:w-[252.7px] min-[120rem]:gap-[42.6px] min-[120rem]:px-[37.2px] min-[120rem]:text-[14.6px] min-[160rem]:h-[90.2px] min-[160rem]:w-[317.3px] min-[160rem]:gap-[53.4px] min-[160rem]:px-[46.8px] min-[160rem]:text-[18.4px]'
        }
      >
        <span>{label}</span>
        <span
          aria-hidden="true"
          className={`text-brand-gold transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          ↓
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            role="listbox"
            initial={reduce ? false : { opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease }}
            className="bg-background w-47.5igin-top-right min-[120rem]:mt-4[160rem]:mt-[20px] absolute right-0 z-50 mt-3 border border-[#d6ccc5] p-2 shadow-[0_25px_70px_rgba(23,29,75,0.14)] 2xl:mt-[13.4px] 2xl:w-[212.8px] 2xl:p-2.25 min-[120rem]:w-[252.7px] min-[120rem]:p-[10.6px] min-[160rem]:w-[317.3px] min-[160rem]:p-[13.4px]"
          >
            {options.map((option) => {
              const active = selected === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => onChange(option.value)}
                  className={`font-secondary flex w-full items-center justify-between px-4 py-3.5 text-[10px] font-medium tracking-[0.09em] uppercase transition-all duration-300 hover:translate-x-1 sm:text-[11px] ${
                    active ? 'bg-brand-navy text-white' : 'text-brand-navy hover:bg-white'
                  } 2xl:px-[17.9px] 2xl:py-[15.7px] 2xl:text-[12.3px] min-[120rem]:px-[21.3px] min-[120rem]:py-[18.6px] min-[120rem]:text-[14.6px] min-[160rem]:px-[26.7px] min-[160rem]:py-[23.4px] min-[160rem]:text-[18.4px]`}
                >
                  <span>{option.label}</span>
                  {active && <span className="text-brand-gold">✓</span>}
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------- Card ---------------------------------- */

/** All hover effects are plain CSS, so a card is one animated element instead of seven */
function ProjectCard({
  project,
  index,
  discoverLabel,
  reduce,
}: {
  project: Project;
  index: number;
  discoverLabel: string;
  reduce: boolean;
}) {
  return (
    <m.article
      initial={reduce ? false : { opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay: reduce ? 0 : (index % 2) * 0.09, ease }}
    >
      <Link
        href={project.href}
        tabIndex={-1}
        aria-hidden="true"
        className="group/media block outline-none"
      >
        <div className="relative aspect-[1.48/1] overflow-hidden bg-[#ddd3ca] shadow-[0_8px_30px_rgba(23,29,75,0.06)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:-translate-y-1.5 group-hover/media:shadow-[0_30px_80px_rgba(23,29,75,0.14)] motion-reduce:transition-none motion-reduce:group-hover/media:translate-y-0">
          <Image
            src={project.image}
            alt=""
            fill
            priority={index < 2}
            sizes="(max-width: 639px) 100vw, (max-width: 1535px) 50vw, (max-width: 1919px) 45vw, (max-width: 2559px) 42vw, 840px"
            quality={70}
            className="object-cover object-center transition-transform duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:scale-[1.065] motion-reduce:transition-none"
          />

          <span
            aria-hidden="true"
            className="bg-brand-navy/2 group-hover/media:bg-brand-navy/12 pointer-events-none absolute inset-0 transition-colors duration-500"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[-120%] z-10 w-[70%] skew-x-[-18deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:translate-x-[320%] motion-reduce:hidden"
          />

          <span
            aria-hidden="true"
            className="border-brand-gold/80 pointer-events-none absolute inset-5 scale-[0.97] border opacity-0 transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:scale-100 group-hover/media:opacity-100 sm:inset-6 2xl:inset-[26.9px] min-[120rem]:inset-[31.9px] min-[160rem]:inset-[40.1px]"
          />

          <div className="absolute top-5 left-5 rounded-full bg-white/40 px-4 py-2.5 backdrop-blur-sm sm:top-6 sm:left-6 2xl:top-[26.9px] 2xl:left-[26.9px] 2xl:px-[17.9px] 2xl:py-[11.2px] min-[120rem]:top-[31.9px] min-[120rem]:left-[31.9px] min-[120rem]:px-[21.3px] min-[120rem]:py-[13.3px] min-[160rem]:top-[40.1px] min-[160rem]:left-[40.1px] min-[160rem]:px-[26.7px] min-[160rem]:py-[16.7px]">
            {' '}
            <div className="flex items-center gap-2.5 2xl:gap-[11.2px] min-[120rem]:gap-[13.3px] min-[160rem]:gap-[16.7px]">
              <span className="bg-brand-gold h-1.5 w-1.5 rounded-full 2xl:h-[6.7px] 2xl:w-[6.7px] min-[120rem]:h-2.5 min-[120rem]:w-2.5 min-[160rem]:h-2.5 min-[160rem]:w-2.5" />{' '}
              <span className="text-brand-navy text-[9px] font-medium tracking-[0.14em] uppercase sm:text-[10px] 2xl:text-[11.2px] min-[120rem]:text-[13.3px] min-[160rem]:text-[16.7px]">
                {project.propertyType}
              </span>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="bg-background text-brand-navy absolute right-5 bottom-5 flex h-11 w-11 translate-y-2.5 items-center justify-center rounded-full opacity-0 shadow-lg transition duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:translate-y-0 group-hover/media:opacity-100 sm:right-6 sm:bottom-6 2xl:right-[26.9px] 2xl:bottom-[26.9px] 2xl:h-[49.3px] 2xl:w-[49.3px] min-[120rem]:right-[31.9px] min-[120rem]:bottom-[31.9px] min-[120rem]:h-[58.5px] min-[120rem]:w-[58.5px] min-[160rem]:right-[40.1px] min-[160rem]:bottom-[40.1px] min-[160rem]:h-[73.5px] min-[160rem]:w-[73.5px]"
          >
            <span className="text-brand-gold text-[17px] 2xl:text-[19px] min-[120rem]:text-[22.6px] min-[160rem]:text-[28.4px]">
              →
            </span>
          </span>
        </div>
      </Link>

      <div className="pt-5 sm:pt-6 lg:pt-7 2xl:pt-[31.4px] min-[120rem]:pt-[37.2px] min-[160rem]:pt-[46.8px]">
        <div className="flex items-center gap-3 2xl:gap-[13.4px] min-[120rem]:gap-4 min-[160rem]:gap-5">
          <span className="bg-brand-gold h-px w-5 2xl:w-[22.4px] min-[120rem]:w-[26.6px] min-[160rem]:w-[33.4px]" />
          <p className="font-secondary text-[9px] font-medium tracking-[0.14em] text-[#737681] uppercase sm:text-[10px] 2xl:text-[11.2px] min-[120rem]:text-[13.3px] min-[160rem]:text-[16.7px]">
            {project.location}
          </p>
        </div>

        <Link
          href={project.href}
          className="group/title focus-visible:ring-brand-gold inline-block outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
        >
          <h3 className="font-primary text-brand-navy mt-2.5 text-[32px] leading-none font-normal tracking-[-0.7px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/title:translate-x-1 sm:text-[36px] lg:text-[40px] xl:text-[44px] 2xl:mt-[11.2px] 2xl:text-[49.3px] min-[120rem]:mt-[13.3px] min-[120rem]:text-[58.5px] min-[160rem]:mt-[16.7px] min-[160rem]:text-[73.5px]">
            {project.title}
          </h3>
        </Link>

        <p className="font-secondary mt-3 text-[10px] font-medium tracking-[0.08em] text-[#5e6470] uppercase sm:text-[11px] lg:text-[12px] 2xl:mt-[13.4px] 2xl:text-[13.4px] min-[120rem]:mt-4 min-[120rem]:text-[16px] min-[160rem]:mt-5 min-[160rem]:text-[20px]">
          {project.specification}
        </p>

        <Link
          href={project.href}
          className="group/link font-secondary text-brand-navy focus-visible:ring-brand-gold mt-5 inline-flex items-center gap-3 text-[9px] font-medium tracking-[0.15em] uppercase outline-none focus-visible:ring-2 focus-visible:ring-offset-4 sm:mt-8 sm:text-[10px] 2xl:mt-[35.8px] 2xl:gap-[13.4px] 2xl:text-[11.2px] min-[120rem]:mt-[42.6px] min-[120rem]:gap-4 min-[120rem]:text-[13.3px] min-[160rem]:mt-[53.4px] min-[160rem]:gap-5 min-[160rem]:text-[16.7px]"
        >
          <span className="relative">
            {discoverLabel}
            <span className="bg-brand-gold absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-400 group-hover/link:scale-x-100" />
          </span>
          <span className="text-brand-gold text-[16px] transition-transform duration-300 group-hover/link:translate-x-1.5 2xl:text-[17.9px] min-[120rem]:text-[21.3px] min-[160rem]:text-[26.7px]">
            →
          </span>
        </Link>
      </div>
    </m.article>
  );
}

/* ------------------------------ Section --------------------------------- */

function Collection({ data }: ProjectCollectionProps) {
  const reduce = useReducedMotion() ?? false;
  const [status, setStatus] = useState<Status>('ALL');
  const [filterOpen, setFilterOpen] = useState(false);

  const has = (value: Status) =>
    value === 'ALL' ? data.items.length > 0 : data.items.some((p) => p.status === value);

  const tabs = useMemo<Option[]>(
    () =>
      (
        [
          { value: 'ALL', label: data.tabs.all },
          { value: 'ONGOING', label: data.tabs.ongoing },
          { value: 'UPCOMING', label: data.tabs.upcoming },
          { value: 'COMPLETED', label: data.tabs.completed },
        ] as Option[]
      ).filter((tab) => tab.label?.trim() && has(tab.value)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data.tabs, data.items],
  );

  const options = useMemo<Option[]>(
    () =>
      (
        [
          { value: 'ALL', label: data.filter.all },
          { value: 'ONGOING', label: data.filter.ongoing },
          { value: 'UPCOMING', label: data.filter.upcoming },
          { value: 'COMPLETED', label: data.filter.completed },
        ] as Option[]
      ).filter((option) => option.label?.trim() && has(option.value)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data.filter, data.items],
  );

  const projects = useMemo(
    () => (status === 'ALL' ? data.items : data.items.filter((p) => p.status === status)),
    [data.items, status],
  );

  const choose = (value: Status) => {
    setStatus(value);
    setFilterOpen(false);
  };

  // Close the filter on outside click or Escape
  useEffect(() => {
    if (!filterOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!(event.target as Element).closest('[data-filter-root]')) setFilterOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFilterOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [filterOpen]);

  const toggleFilter = () => setFilterOpen((open) => !open);

  return (
    <section className="bg-background relative w-full overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:px-[5vw] lg:py-[5vw]">
      {/* Soft gradients (cheaper than blurred circles) */}
      <div
        aria-hidden="true"
        className="from-brand-gold/6 2xl:h-224-min-[120rem]:h-266-[min-[160rem]:h-334w2xl:w-4xlmin-[120rem]:w-266-[160rem]:w-[1336px] pointer-events-none absolute -top-15 -right-82.5 h-200 w-200 bg-radial to-transparent to-70%"
      />
      <div
        aria-hidden="true"
        className="from-brand-navy/4ter-events-none w-187.5g-radial absolute top-[40%] -left-87.5 h-187.5 to-transparent to-70% 2xl:h-210 2xl:w-210 min-[120rem]:h-[997.5px] min-[120rem]:w-[997.5px] min-[160rem]:h-[1252.5px] min-[160rem]:w-[1252.5px]"
      />

      <div className="relative mx-auto w-full max-w-[1680px] 2xl:max-w-[1881.6px] min-[120rem]:max-w-[2234.4px] min-[160rem]:max-w-[2805.6px]">
        <m.header
          initial={reduce ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease }}
          className="2xl:max-w-294[120rem]:max-w-[1396.5px] max-w-262.5 min-[160rem]:max-w-[1753.5px]"
        >
          <div className="flex items-center gap-4 2xl:gap-[17.9px] min-[120rem]:gap-[21.3px] min-[160rem]:gap-[26.7px]">
            <span className="bg-brand-gold h-px w-11 2xl:w-[49.3px] min-[120rem]:w-[58.5px] min-[160rem]:w-[73.5px]" />
            <span className="text-brand-navy text-[10px] font-medium tracking-[0.18em] uppercase sm:text-[11px] lg:text-[12px] 2xl:text-[13.4px] min-[120rem]:text-[16px] min-[160rem]:text-[20px]">
              {data.eyebrow}
            </span>
          </div>

          <h2 className="font-primary text-brand-navy mt-4 max-w-237.5 text-[clamp(38px,12vw,48px)] leading-[0.98] font-normal tracking-[-1.8px] sm:text-[60px] md:text-[70px] lg:text-[5.5vw] xl:text-[82px] 2xl:mt-[17.9px] 2xl:max-w-266 2xl:text-[91.8px] min-[120rem]:mt-[21.3px] min-[120rem]:max-w-[1263.5px] min-[120rem]:text-[109.1px] min-[160rem]:mt-[26.7px] min-[160rem]:max-w-[1586.5px] min-[160rem]:text-[136.9px]">
            {data.title}
          </h2>
          <div className="bg-brand-gold h-0.5-[70px] mt-5 sm:w-22.5 2xl:mt-[22.4px] 2xl:h-[2.2px] 2xl:w-[100.8px] min-[120rem]:mt-[26.6px] min-[120rem]:h-[2.7px] min-[120rem]:w-[119.7px] min-[160rem]:mt-[33.4px] min-[160rem]:h-[3.3px] min-[160rem]:w-[150.3px]" />

          <p className="max-w-180t-[13px] mt-5 leading-[1.8] text-[#4e5564] sm:text-[14px] lg:text-[15px] xl:text-[16px] 2xl:mt-[22.4px] 2xl:max-w-[806.4px] 2xl:text-[17.9px] min-[120rem]:mt-[26.6px] min-[120rem]:max-w-[957.6px] min-[120rem]:text-[21.3px] min-[160rem]:mt-[33.4px] min-[160rem]:max-w-[1202.4px] min-[160rem]:text-[26.7px]">
            {data.description}
          </p>
        </m.header>

        <m.div
          initial={reduce ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="mt-10 lg:mt-[3.5vw]"
        >
          {/* Phones and tablets: current selection + filter button */}
          <div className="flex items-center justify-between gap-6 py-3 lg:hidden 2xl:gap-[26.9px] 2xl:py-[13.4px] min-[120rem]:gap-[31.9px] min-[120rem]:py-4 min-[160rem]:gap-[40.1px] min-[160rem]:py-5">
            <div className="flex min-w-0 flex-1 items-center gap-3 2xl:gap-[13.4px] min-[120rem]:gap-4 min-[160rem]:gap-5">
              <span className="bg-brand-gold block h-0.5 w-8 shrink-0 2xl:h-[2.2px] 2xl:w-[35.8px] min-[120rem]:h-[2.7px] min-[120rem]:w-[42.6px] min-[160rem]:h-[3.3px] min-[160rem]:w-[53.4px]" />
              <span className="font-secondary text-brand-navy truncate text-[16px] font-medium tracking-[0.04em] uppercase 2xl:text-[17.9px] min-[120rem]:text-[21.3px] min-[160rem]:text-[26.7px]">
                {tabs.find((tab) => tab.value === status)?.label}
              </span>
              <span className="bg-brand-gold h-1.5 w-1.5 shrink-0 rounded-full 2xl:h-[6.7px] 2xl:w-[6.7px] min-[120rem]:h-2 min-[120rem]:w-2 min-[160rem]:h-2.5 min-[160rem]:w-2.5" />
            </div>
            <FilterDropdown
              mobile
              label={data.filter.label}
              options={options}
              selected={status}
              open={filterOpen}
              onToggle={toggleFilter}
              onChange={choose}
              reduce={reduce}
            />
          </div>

          {/* Desktop: tabs + filter */}
          <div className="hidden lg:flex lg:items-center lg:justify-between lg:gap-4 2xl:gap-[17.9px] min-[120rem]:gap-[21.3px] min-[160rem]:gap-[26.7px]">
            <ProjectTabs tabs={tabs} active={status} onChange={choose} />
            {/* <FilterDropdown
              label={data.filter.label}
              options={options}
              selected={status}
              open={filterOpen}
              onToggle={toggleFilter}
              onChange={choose}
              reduce={reduce}
            /> */}
          </div>
        </m.div>

        {projects.length > 0 ? (
          <m.div
            key={status}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 px-2 sm:mt-16 sm:grid-cols-2 sm:gap-y-16 md:px-10 lg:mt-[4.5vw] lg:gap-x-[5vw] lg:gap-y-[4.5vw] xl:gap-x-[5.5vw] 2xl:px-[44.8px] min-[120rem]:px-[53.2px] min-[160rem]:px-[66.8px]"
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                discoverLabel={data.discoverLabel}
                reduce={reduce}
              />
            ))}
          </m.div>
        ) : (
          <div className="flex min-h-75 items-center justify-center 2xl:min-h-84 min-[120rem]:min-h-99.75 min-[160rem]:min-h-125.25">
            <div className="text-center">
              <div className="bg-brand-gold mx-auto mb-5 h-px w-10 2xl:mb-[22.4px] 2xl:w-[44.8px] min-[120rem]:mb-[26.6px] min-[120rem]:w-[53.2px] min-[160rem]:mb-[33.4px] min-[160rem]:w-[66.8px]" />
              <p className="font-secondary text-text-secondary text-[13px] sm:text-[14px] 2xl:text-[15.7px] min-[120rem]:text-[18.6px] min-[160rem]:text-[23.4px]">
                {data.emptyState}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProjectCollection(props: ProjectCollectionProps) {
  return (
    <LazyMotion features={domAnimation}>
      <Collection {...props} />
    </LazyMotion>
  );
}
export function ProjectGrid({
  items,
  discoverLabel,
}: {
  items: readonly Project[];
  discoverLabel: string;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <LazyMotion features={domAnimation}>
      <div className="grid grid-cols-1 gap-x-10 gap-y-14 px-2 sm:grid-cols-2 sm:gap-y-16 md:px-10 lg:gap-x-[5vw] lg:gap-y-[4.5vw] xl:gap-x-[5.5vw] 2xl:px-[44.8px] min-[120rem]:px-[53.2px] min-[160rem]:px-[66.8px]">
        {items.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            discoverLabel={discoverLabel}
            reduce={reduce}
          />
        ))}
      </div>
    </LazyMotion>
  );
}
