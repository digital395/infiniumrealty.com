'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import {
  memo,
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { navbarData, type FeaturedProject, type NavItem } from '@/data/navbar';

// Loaded only when someone first opens the enquiry form.
// PERF: the chunk is also warmed up the first time the menu opens (the Enquire
// button lives inside the menu), so the modal appears instantly on click.
const loadPopup = () => import('@/components/common/popup');
const EnquiryModal = dynamic(loadPopup, { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
};

const drawerVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.4, ease, staggerChildren: 0.04, delayChildren: 0.12 },
  },
  exit: { x: '100%', transition: { duration: 0.3, ease } },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.18, ease } },
};

// PERF: built once instead of on every render of every nav item
const dropdownMotion = {
  variants: dropdownVariants,
  initial: 'hidden',
  animate: 'visible',
  exit: 'exit',
} as const;
const dropdownMotionReduced = { ...dropdownMotion, transition: { duration: 0 } } as const;

const navLinkClass =
  'group relative flex items-center whitespace-nowrap py-3 text-[15px] xl:text-[16px] text-[#173c70] transition-colors duration-300 hover:text-[#c18a45] 2xl:py-[13.4px] min-[120rem]:py-[16px] min-[160rem]:py-[20px] 2xl:text-[17.9px] min-[120rem]:text-[21.3px] min-[160rem]:text-[26.7px]';

let desktopMql: MediaQueryList | undefined;
const getMql = () => (desktopMql ??= window.matchMedia('(min-width: 64rem)'));
const subscribeDesktop = (notify: () => void) => {
  const mql = getMql();
  mql.addEventListener('change', notify);
  return () => mql.removeEventListener('change', notify);
};
const useIsDesktop = () =>
  useSyncExternalStore(
    subscribeDesktop,
    () => getMql().matches,
    () => false,
  );

const ALL_ITEMS: readonly NavItem[] = [...navbarData.navigation, ...navbarData.menuNavigation];

/* ----------------------------- Small pieces ------------------------------ */

function SmartLink({
  href,
  children,
  onClick,
  className,
}: {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  if (!href) {
    return (
      <span aria-disabled="true" className={`${className ?? ''} cursor-not-allowed opacity-50`}>
        {children}
      </span>
    );
  }
  if (/^https?:\/\//i.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

// PERF: the chevron rotation is a CSS transform transition (GPU, no JS per frame)
// instead of a framer-motion component. Same 0.25s, same easing.
function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] 2xl:h-[17.9px] 2xl:w-[17.9px] min-[120rem]:h-[21.3px] min-[120rem]:w-[21.3px] min-[160rem]:h-[26.7px] min-[160rem]:w-[26.7px] ${
        open ? 'rotate-180' : 'rotate-0'
      }`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`h-4 w-4 ${className} 2xl:h-[17.9px] 2xl:w-[17.9px] min-[120rem]:h-[21.3px] min-[120rem]:w-[21.3px] min-[160rem]:h-[26.7px] min-[160rem]:w-[26.7px]`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12H19M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="h-5.5 w-5.5 2xl:h-[24.6px] 2xl:w-[24.6px] min-[120rem]:h-[29.3px] min-[120rem]:w-[29.3px] min-[160rem]:h-[36.7px] min-[160rem]:w-[36.7px]"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <m.path
        key={open ? 'close' : 'open'}
        d={open ? 'M6 6L18 18M18 6L6 18' : 'M4 7H20M4 12H20M4 17H20'}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.25 }}
      />
    </svg>
  );
}

function EnquiryButton({ onEnquiry, className }: { onEnquiry: () => void; className: string }) {
  return (
    <button
      type="button"
      onClick={onEnquiry}
      aria-label={navbarData.enquiry.ariaLabel}
      className={`group bg-brand-gold hover:text-brand-navy inline-flex items-center justify-center gap-3 text-white transition-colors duration-300 hover:bg-white ${className} 2xl:gap-[13.4px] min-[120rem]:gap-4 min-[160rem]:gap-5`}
    >
      <span>Enquire with us</span>
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

// PERF: memoised, so typing in the search box doesn't re-render every card/image
const FeaturedCard = memo(function FeaturedCard({
  project,
  onClose,
}: {
  project: FeaturedProject;
  onClose: () => void;
}) {
  return (
    <SmartLink
      href={project.href}
      onClick={onClose}
      className="group relative block overflow-hidden bg-[#0e2347]"
    >
      <div className="relative aspect-[4/3.2]">
        <Image
          src={project.image}
          alt={project.label}
          fill
          sizes="(min-width: 2560px) 470px, (min-width: 1920px) 370px, 280px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0b1c3a]/90 via-[#0b1c3a]/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 2xl:gap-[13.4px] 2xl:p-[13.4px] min-[120rem]:gap-4 min-[120rem]:p-4 min-[160rem]:gap-5 min-[160rem]:p-5">
          <div className="min-w-0">
            <h3 className="truncate text-[16px] text-white">{project.label}</h3>
            <p className="mt-0.5 truncate text-[12px] leading-snug text-white/75 2xl:mt-[2.2px] min-[120rem]:mt-[2.7px] min-[160rem]:mt-[3.3px]">
              {project.location}
            </p>
          </div>
          <span className="bg-brand-gold flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1 2xl:h-[35.8px] 2xl:w-[35.8px] min-[120rem]:h-[42.6px] min-[120rem]:w-[42.6px] min-[160rem]:h-[53.4px] min-[160rem]:w-[53.4px]">
            <ArrowIcon />
          </span>
        </div>
      </div>
    </SmartLink>
  );
});

function SearchBox({
  onSearch,
  onQueryChange,
  autoFocus = false,
}: {
  onSearch: (query: string) => void;
  onQueryChange?: (query: string) => void;
  autoFocus?: boolean;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  // PERF/FIX: focusing with the `autoFocus` attribute while the drawer is still
  // sliding in from off-screen makes the browser scroll/jump to reveal it.
  // preventScroll keeps the slide-in smooth; focus behaviour is otherwise identical.
  useEffect(() => {
    if (autoFocus) inputRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    if (value) onSearch(value);
  };

  return (
    <form role="search" onSubmit={submit} className="relative">
      <label htmlFor={id} className="sr-only">
        Search
      </label>
      <span className="text-brand-gold pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 2xl:left-[17.9px] min-[120rem]:left-[21.3px] min-[160rem]:left-[26.7px]">
        <svg
          className="h-5 w-5 2xl:h-[22.4px] 2xl:w-[22.4px] min-[120rem]:h-[26.6px] min-[120rem]:w-[26.6px] min-[160rem]:h-[33.4px] min-[160rem]:w-[33.4px]"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onQueryChange?.(e.target.value);
        }}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Search projects, pages…"
        className="focus:border-brand-gold h-12 w-full rounded-none border border-white/15 bg-white/5 pr-24 pl-12 text-[15px] text-white transition-colors outline-none placeholder:text-white/50 focus:bg-white/10 2xl:h-[53.8px] 2xl:pr-[107.5px] 2xl:pl-[53.8px] min-[120rem]:h-[63.8px] min-[120rem]:pr-[127.7px] min-[120rem]:pl-[63.8px] min-[160rem]:h-[80.2px] min-[160rem]:pr-[160.3px] min-[160rem]:pl-[80.2px] [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="bg-brand-gold absolute top-1/2 right-1.5 h-9 -translate-y-1/2 px-4 text-[13px] text-white transition-colors duration-300 hover:bg-white hover:text-[#173c70] 2xl:right-[6.7px] 2xl:h-[40.3px] 2xl:px-[17.9px] min-[120rem]:right-2 min-[120rem]:h-[47.9px] min-[120rem]:px-[21.3px] min-[160rem]:right-2.5 min-[160rem]:h-[60.1px] min-[160rem]:px-[26.7px]"
      >
        Search
      </button>
    </form>
  );
}

/* --------------------------- Desktop navigation -------------------------- */

type ItemProps = {
  item: NavItem;
  open: boolean;
  onToggle: (label: string) => void;
  onHover: (label: string | null) => void;
  onClose: () => void;
  reduce: boolean;
};

function DesktopItemBase({ item, open, onToggle, onHover, onClose, reduce }: ItemProps) {
  const mega = item.variant === 'mega-menu';
  // Touch taps must not count as hover, or the tap would open and then close the menu
  const hover = (label: string | null) => (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse') onHover(label);
  };

  if (!item.children?.length) {
    return (
      <div onPointerEnter={hover(null)}>
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="group relative flex items-center py-3 text-[15px] whitespace-nowrap text-[#171D48] transition-colors duration-300 hover:text-[#c18a45] xl:text-[16px] 2xl:py-[13.4px] 2xl:text-[17.9px] min-[120rem]:py-4 min-[120rem]:text-[21.3px] min-[160rem]:py-5 min-[160rem]:text-[26.7px]"
        >
          <span>{item.label}</span>
          <span className="bg-brand-gold absolute right-2 bottom-1 left-2 h-0.5 origin-left scale-x-0 rounded-full group-hover:scale-x-100 2xl:right-2.25 2xl:bottom-[4.5px] 2xl:left-2.25 2xl:h-[2.2px] min-[120rem]:right-[10.6px] min-[120rem]:bottom-[5.3px] min-[120rem]:left-[10.6px] min-[120rem]:h-[2.7px] min-[160rem]:right-[13.4px] min-[160rem]:bottom-[6.7px] min-[160rem]:left-[13.4px] min-[160rem]:h-[3.3px]" />
        </SmartLink>
      </div>
    );
  }

  const triggerClass = `${navLinkClass} text-brand-navy hover:text-brand-gold`;

  // PERF: the underline used to animate `width` (forces layout every frame).
  // It now animates `transform: scaleX` from the left edge: same look, GPU only.
  const underline = (
    <span
      className={`bg-brand-gold absolute bottom-1 left-0 h-0.5 w-full origin-left rounded-full transition-transform duration-250 2xl:bottom-[4.5px] 2xl:h-[2.2px] min-[120rem]:bottom-[5.3px] min-[120rem]:h-[2.7px] min-[160rem]:bottom-[6.7px] min-[160rem]:h-[3.3px] ${
        open ? 'scale-x-100' : 'scale-x-0'
      } ${mega ? 'hover:scale-x-100' : ''}`}
    />
  );
  const motionProps = reduce ? dropdownMotionReduced : dropdownMotion;

  return (
    <div
      className="flex items-center gap-1 2xl:gap-[4.5px] min-[120rem]:gap-[5.3px] min-[160rem]:gap-[6.7px]"
      onPointerEnter={hover(item.label)}
    >
      {mega ? (
        <>
          <div className="relative">
            <SmartLink href={item.href} onClick={onClose} className={triggerClass}>
              {item.label}
              {underline}
            </SmartLink>
          </div>
          <button
            type="button"
            aria-label={`Toggle ${item.label}`}
            aria-expanded={open}
            onClick={() => onToggle(item.label)}
            className="text-brand-navy hover:bg-brand-gold/10 hover:text-brand-gold flex h-8 w-8 items-center justify-center rounded-full transition-colors 2xl:h-[35.8px] 2xl:w-[35.8px] min-[120rem]:h-[42.6px] min-[120rem]:w-[42.6px] min-[160rem]:h-[53.4px] min-[160rem]:w-[53.4px]"
          >
            <ChevronIcon open={open} />
          </button>
        </>
      ) : (
        <div>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => onToggle(item.label)}
            className={`${triggerClass} gap-2 2xl:gap-2.25 min-[120rem]:gap-[10.6px] min-[160rem]:gap-[13.4px]`}
          >
            {item.label}
            <ChevronIcon open={open} />
            {underline}
          </button>
        </div>
      )}

      <AnimatePresence>
        {open && !mega && (
          <m.div
            key="dropdown"
            {...motionProps}
            className="bg-brand-navy absolute top-full z-120 mt-2 w-57.5 -translate-x-1/2 overflow-hidden border-t border-white/10 p-2 shadow-xl 2xl:mt-2.25 2xl:w-[257.6px] 2xl:p-2.25 min-[120rem]:mt-[10.6px] min-[120rem]:w-[305.9px] min-[120rem]:p-[10.6px] min-[160rem]:mt-[13.4px] min-[160rem]:w-[384.1px] min-[160rem]:p-[13.4px]"
          >
            {item.children.map((child) => (
              <SmartLink
                key={child.label}
                href={child.href}
                onClick={onClose}
                className="flex min-h-11 items-center justify-between rounded-md px-3 text-[14px] text-white/90 transition-colors hover:bg-white/10 hover:text-[#e8bd88] 2xl:min-h-[49.3px] 2xl:px-[13.4px] min-[120rem]:min-h-[58.5px] min-[120rem]:px-4 min-[160rem]:min-h-[73.5px] min-[160rem]:px-5"
              >
                {child.label}
                <ArrowIcon className="text-brand-gold" />
              </SmartLink>
            ))}
          </m.div>
        )}

        {open && mega && (
          <m.div
            key="mega"
            {...motionProps}
            className="bg-brand-navy absolute top-full left-1/2 z-110 hidden w-[min(1050px,calc(100vw-48px))] -translate-x-1/2 border-t border-white/10 shadow-2xl shadow-black/20 lg:block 2xl:w-[min(1180px,calc(100vw-48px))] min-[120rem]:w-[min(1400px,calc(100vw-48px))] min-[160rem]:w-[min(1750px,calc(100vw-48px))]"
          >
            <div className="grid grid-cols-3 gap-0 px-8 py-7 2xl:px-[35.8px] 2xl:py-[31.4px] min-[120rem]:px-[42.6px] min-[120rem]:py-[37.2px] min-[160rem]:px-[53.4px] min-[160rem]:py-[46.8px]">
              {item.children.map((category, index) => (
                <div
                  key={category.label}
                  className={`min-w-0 ${index > 0 ? 'border-l border-white/10 pl-8 2xl:pl-[35.8px] min-[120rem]:pl-[42.6px] min-[160rem]:pl-[53.4px]' : ''} ${index < (item.children?.length ?? 0) - 1 ? 'pr-8 2xl:pr-[35.8px] min-[120rem]:pr-[42.6px] min-[160rem]:pr-[53.4px]' : ''}`}
                >
                  <div className="mb-5 flex items-center gap-3 2xl:mb-[22.4px] 2xl:gap-[13.4px] min-[120rem]:mb-[26.6px] min-[120rem]:gap-4 min-[160rem]:mb-[33.4px] min-[160rem]:gap-5">
                    <span className="bg-brand-gold h-0.5 w-6 shrink-0 2xl:h-[2.2px] 2xl:w-[26.9px] min-[120rem]:h-[2.7px] min-[120rem]:w-[31.9px] min-[160rem]:h-[3.3px] min-[160rem]:w-[40.1px]" />
                    <h3 className="text-brand-gold text-[16px] whitespace-nowrap">
                      {category.label}
                    </h3>
                  </div>
                  <ul className="space-y-3.5 2xl:space-y-[15.7px] min-[120rem]:space-y-[18.6px] min-[160rem]:space-y-[23.4px]">
                    {category.children?.map((project) => (
                      <li key={project.label}>
                        <SmartLink
                          href={project.href}
                          onClick={onClose}
                          className="group hover:text-brand-gold flex items-center gap-3 text-[15px] leading-none whitespace-nowrap text-white/95 transition-all duration-200 hover:translate-x-1 2xl:gap-[13.4px] min-[120rem]:gap-4 min-[160rem]:gap-5"
                        >
                          <span className="whitespace-nowrap">{project.label}</span>
                          {project.href && (
                            <ArrowIcon className="text-brand-gold shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100" />
                          )}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const DesktopItem = memo(DesktopItemBase);

/* ------------------------------- Drawers --------------------------------- */

type DrawerProps = {
  onClose: () => void;
  onEnquiry: () => void;
  onSearch: (query: string) => void;
};

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-2 flex items-center gap-2 2xl:mb-2.25 2xl:gap-2.25 min-[120rem]:mb-[10.6px] min-[120rem]:gap-[10.6px] min-[160rem]:mb-[13.4px] min-[160rem]:gap-[13.4px]">
      <span className="bg-brand-gold h-0.5 w-4 2xl:h-[2.2px] 2xl:w-[17.9px] min-[120rem]:h-[2.7px] min-[120rem]:w-[21.3px] min-[160rem]:h-[3.3px] min-[160rem]:w-[26.7px]" />
      <span className="text-brand-gold text-[11px] tracking-[0.12em] uppercase 2xl:text-[12.3px] min-[120rem]:text-[14.6px] min-[160rem]:text-[18.4px]">
        {children}
      </span>
    </div>
  );
}

function SearchResults({ query, onClose }: { query: string; onClose: () => void }) {
  const pages = ALL_ITEMS.filter((item) => item.label.toLowerCase().includes(query));
  const projects = navbarData.featuredProjects.filter((p) => p.label.toLowerCase().includes(query));

  if (!pages.length && !projects.length) {
    return (
      <div className="flex min-h-22.5 items-center justify-center 2xl:min-h-[100.8px] min-[120rem]:min-h-[119.7px] min-[160rem]:min-h-[150.3px]">
        <div className="text-center">
          <p className="text-[14px] text-white/80">No results found</p>
          <p className="mt-1 text-[11px] text-white/40 2xl:mt-[4.5px] min-[120rem]:mt-[5.3px] min-[160rem]:mt-[6.7px]">
            Try searching for another page or project.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 2xl:gap-[26.9px] min-[120rem]:gap-[31.9px] min-[160rem]:gap-[40.1px]">
      {pages.length > 0 && (
        <div>
          <SectionLabel>Pages</SectionLabel>
          <div className="flex flex-col">
            {pages.map((item) => (
              <SmartLink
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="group flex items-center justify-between border-b border-white/10 py-3 text-[15px] text-white transition-all hover:pl-2 hover:text-[#e8bd88] 2xl:py-[13.4px] min-[120rem]:py-4 min-[160rem]:py-5"
              >
                <span>{item.label}</span>
                <ArrowIcon className="text-brand-gold opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
              </SmartLink>
            ))}
          </div>
        </div>
      )}
      {projects.length > 0 && (
        <div>
          <SectionLabel>Projects</SectionLabel>
          <div className="flex flex-col">
            {projects.map((project) => (
              <div key={project.label} className="border-b border-white/10">
                <FeaturedCard project={project} onClose={onClose} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// PERF: the quick-links / featured-projects block is memoised, so typing in the
// search box (which re-renders the drawer) no longer re-renders all of this.
const DesktopDrawerDefault = memo(function DesktopDrawerDefault({
  onClose,
  onEnquiry,
}: {
  onClose: () => void;
  onEnquiry: () => void;
}) {
  return (
    <>
      <m.div variants={itemVariants}>
        <div className="mb-4 flex items-center gap-3 2xl:mb-[17.9px] 2xl:gap-[13.4px] min-[120rem]:mb-[21.3px] min-[120rem]:gap-4 min-[160rem]:mb-[26.7px] min-[160rem]:gap-5">
          <span className="bg-brand-gold h-0.5 w-5 2xl:h-[2.2px] 2xl:w-[22.4px] min-[120rem]:h-[2.7px] min-[120rem]:w-[26.6px] min-[160rem]:h-[3.3px] min-[160rem]:w-[33.4px]" />
          <h2 className="text-brand-gold text-[14px] tracking-[0.12em] uppercase 2xl:text-[15.7px] min-[120rem]:text-[18.6px] min-[160rem]:text-[23.4px]">
            Quick Links
          </h2>
        </div>
        <nav aria-label="More pages" className="flex flex-col">
          {navbarData.menuNavigation.map((item) => (
            <m.div key={item.label} variants={itemVariants}>
              <SmartLink
                href={item.href}
                onClick={onClose}
                className="group flex items-center justify-between border-b border-white/10 py-3 text-[17px] text-white transition-all duration-300 hover:pl-2 hover:text-[#e8bd88] 2xl:py-[13.4px] min-[120rem]:py-4 min-[160rem]:py-5"
              >
                <span>{item.label}</span>
                <ArrowIcon className="text-brand-gold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
              </SmartLink>
            </m.div>
          ))}
        </nav>
      </m.div>

      <m.div
        variants={itemVariants}
        className="mt-8 2xl:mt-[35.8px] min-[120rem]:mt-[42.6px] min-[160rem]:mt-[53.4px]"
      >
        <div className="mb-5 flex items-center justify-between 2xl:mb-[22.4px] min-[120rem]:mb-[26.6px] min-[160rem]:mb-[33.4px]">
          <div className="flex items-center gap-3 2xl:gap-[13.4px] min-[120rem]:gap-4 min-[160rem]:gap-5">
            <span className="bg-brand-gold h-0.5 w-5 2xl:h-[2.2px] 2xl:w-[22.4px] min-[120rem]:h-[2.7px] min-[120rem]:w-[26.6px] min-[160rem]:h-[3.3px] min-[160rem]:w-[33.4px]" />
            <h2 className="text-brand-gold text-[16px] 2xl:text-[17.9px] min-[120rem]:text-[21.3px] min-[160rem]:text-[26.7px]">
              Featured Projects
            </h2>
          </div>
          <SmartLink
            href="/projects"
            onClick={onClose}
            className="text-[14px] text-white transition-colors hover:text-[#e8bd88]"
          >
            View all
          </SmartLink>
        </div>
        <div className="grid grid-cols-2 gap-4 2xl:gap-[17.9px] min-[120rem]:gap-[21.3px] min-[160rem]:gap-[26.7px]">
          {navbarData.featuredProjects.map((project) => (
            <m.div key={project.label} variants={itemVariants}>
              <FeaturedCard project={project} onClose={onClose} />
            </m.div>
          ))}
        </div>
      </m.div>

      <m.div
        variants={itemVariants}
        className="mt-7 2xl:mt-[31.4px] min-[120rem]:mt-[37.2px] min-[160rem]:mt-[46.8px]"
      >
        <EnquiryButton
          onEnquiry={onEnquiry}
          className="h-12 w-full text-[15px] 2xl:h-[53.8px] 2xl:text-[16.8px] min-[120rem]:h-[63.8px] min-[120rem]:text-[20px] min-[160rem]:h-[80.2px] min-[160rem]:text-[25px]"
        />
      </m.div>
    </>
  );
});

function DesktopDrawer({
  onClose,
  onEnquiry,
  onSearch,
  onLeave,
  reduce,
}: DrawerProps & { onLeave: () => void; reduce: boolean }) {
  const [query, setQuery] = useState('');
  // PERF: the input stays instantly responsive; the (heavier) results list
  // updates at lower priority so fast typing never stutters.
  const deferredQuery = useDeferredValue(query);
  const search = deferredQuery.trim().toLowerCase();

  return (
    <m.aside
      aria-label="Menu"
      variants={drawerVariants}
      initial={reduce ? false : 'hidden'}
      animate="visible"
      exit="exit"
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onLeave();
      }}
      className="bg-brand-navy fixed inset-y-0 right-0 z-120 hidden h-dvh w-140 max-w-[90vw] flex-col shadow-[-20px_0_60px_rgba(11,28,58,0.45)] lg:flex 2xl:w-[627.2px] min-[120rem]:w-[744.8px] min-[160rem]:w-[935.2px]"
    >
      <div className="flex h-17.5 shrink-0 items-center justify-end border-b border-[#173c70]/10 bg-white px-6 2xl:h-[78.4px] 2xl:px-[26.9px] min-[120rem]:h-[93.1px] min-[120rem]:px-[31.9px] min-[160rem]:h-[116.9px] min-[160rem]:px-[40.1px]">
        <button
          type="button"
          aria-label={navbarData.accessibility.closeMenu}
          onClick={onClose}
          className="border-brand-navy/30 text-brand-navy hover:border-brand-gold hover:bg-brand-gold flex h-10 items-center justify-center gap-3 rounded-full border bg-transparent px-5 text-[14px] tracking-wide transition-colors duration-300 hover:text-white 2xl:h-[44.8px] 2xl:gap-[13.4px] 2xl:px-[22.4px] min-[120rem]:h-[53.2px] min-[120rem]:gap-4 min-[120rem]:px-[26.6px] min-[160rem]:h-[66.8px] min-[160rem]:gap-5 min-[160rem]:px-[33.4px]"
        >
          <span>MENU</span>
          <MenuIcon open />
        </button>
      </div>
      <div className="from-brand-gold to-brand-gold h-1 w-full shrink-0 bg-linear-to-r via-[#e8bd88] 2xl:h-[4.5px] min-[120rem]:h-[5.3px] min-[160rem]:h-[6.7px]" />

      <div className="flex-1 overflow-y-auto overscroll-contain px-7 py-7 xl:px-8 2xl:px-[35.8px] 2xl:py-[31.4px] min-[120rem]:px-[42.6px] min-[120rem]:py-[37.2px] min-[160rem]:px-[53.4px] min-[160rem]:py-[46.8px]">
        <m.div
          variants={itemVariants}
          className="mb-5 2xl:mb-[22.4px] min-[120rem]:mb-[26.6px] min-[160rem]:mb-[33.4px]"
        >
          <SearchBox onSearch={onSearch} onQueryChange={setQuery} autoFocus />
        </m.div>

        {search ? (
          <m.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-navy w-full border border-white/10 p-4 2xl:p-[17.9px] min-[120rem]:p-[21.3px] min-[160rem]:p-[26.7px]"
          >
            <SearchResults query={search} onClose={onClose} />
          </m.div>
        ) : (
          <DesktopDrawerDefault onClose={onClose} onEnquiry={onEnquiry} />
        )}
      </div>
    </m.aside>
  );
}

const MobileItem = memo(function MobileItem({
  item,
  open,
  onToggle,
  onClose,
  reduce,
}: Omit<ItemProps, 'onHover'>) {
  if (!item.children?.length) {
    return (
      <m.div variants={itemVariants}>
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="flex min-h-13 items-center justify-between border-b border-white/10 text-[18px] text-white transition-colors hover:text-[#e8bd88]"
        >
          {item.label}
          <ArrowIcon className="text-brand-gold" />
        </SmartLink>
      </m.div>
    );
  }

  const link = (child: NavItem, className: string) => (
    <SmartLink
      key={child.label}
      href={child.href}
      onClick={onClose}
      className={`flex min-h-11 items-center justify-between text-[15px] text-white/90 transition-colors hover:text-[#e8bd88] ${className}`}
    >
      {child.label}
      {child.href && <ArrowIcon className="text-brand-gold" />}
    </SmartLink>
  );

  // Items such as "About" have no page of their own, so the label opens the list
  const labelClass =
    'flex flex-1 items-center self-stretch text-[18px] text-white transition-colors hover:text-[#e8bd88]';

  return (
    <m.div variants={itemVariants} className="border-b border-white/10">
      <div className="flex min-h-13 items-center justify-between">
        {item.href ? (
          <SmartLink href={item.href} onClick={onClose} className={labelClass}>
            {item.label}
          </SmartLink>
        ) : (
          <button type="button" onClick={() => onToggle(item.label)} className={labelClass}>
            {item.label}
          </button>
        )}
        <button
          type="button"
          aria-label={`${open ? 'Close' : 'Open'} ${item.label}`}
          aria-expanded={open}
          onClick={() => onToggle(item.label)}
          className="text-brand-gold flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
        >
          <ChevronIcon open={open} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <m.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-4 pl-3">
              {item.children.map((child) =>
                child.children?.length ? (
                  <div key={child.label}>
                    <div className="mb-1 flex items-center gap-3">
                      <span className="bg-brand-gold h-0.5 w-4" />
                      <p className="text-brand-gold text-[14px]">{child.label}</p>
                    </div>
                    {child.children.map((grandChild) => link(grandChild, 'pl-7'))}
                  </div>
                ) : (
                  link(child, '')
                ),
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
});

function MobileDrawer({
  openItem,
  onToggle,
  onClose,
  onEnquiry,
  onSearch,
  reduce,
}: DrawerProps & { openItem: string | null; onToggle: (label: string) => void; reduce: boolean }) {
  return (
    <m.aside
      aria-label="Menu"
      variants={drawerVariants}
      initial={reduce ? false : 'hidden'}
      animate="visible"
      exit="exit"
      className="fixed inset-y-0 right-0 z-120 flex h-dvh w-[90%] max-w-95 flex-col bg-[#142f59] shadow-[-20px_0_60px_rgba(11,28,58,0.45)] lg:hidden"
    >
      <div className="flex h-19 shrink-0 items-center justify-between border-b border-[#173c70]/10 bg-white px-5">
        <Link
          href={navbarData.logo.href}
          aria-label={navbarData.logo.alt}
          onClick={onClose}
          className="w-30"
        >
          <Image
            src={navbarData.logo.src}
            alt={navbarData.logo.alt}
            width={navbarData.logo.width}
            height={navbarData.logo.height}
            className="h-auto w-full object-contain"
          />
        </Link>
        <button
          type="button"
          aria-label={navbarData.accessibility.closeMenu}
          onClick={onClose}
          className="border-brand-navy text-brand-navy hover:border-brand-gold hover:bg-brand-gold flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 hover:text-white"
        >
          <MenuIcon open />
        </button>
      </div>
      <div className="from-brand-gold to-brand-gold h-1 w-full shrink-0 bg-linear-to-r via-[#e8bd88]" />

      <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4 pb-8">
        <m.div variants={itemVariants} className="mb-3">
          <SearchBox onSearch={onSearch} />
        </m.div>

        <nav aria-label="Mobile navigation">
          {ALL_ITEMS.map((item) => (
            <MobileItem
              key={item.label}
              item={item}
              open={openItem === item.label}
              onToggle={onToggle}
              onClose={onClose}
              reduce={reduce}
            />
          ))}
        </nav>

        <m.div variants={itemVariants} className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="bg-brand-gold h-0.5 w-5" />
              <h2 className="text-brand-gold text-[16px]">Featured projects</h2>
            </div>
            <SmartLink href="/projects" onClick={onClose} className="text-[14px] text-white">
              View all
            </SmartLink>
          </div>
          <div className="-mx-5 flex snap-x snap-mandatory scrollbar-none gap-3 overflow-x-auto px-5 pb-2 [&::-webkit-scrollbar]:hidden">
            {navbarData.featuredProjects.map((project) => (
              <div key={project.label} className="w-[72%] shrink-0 snap-start">
                <FeaturedCard project={project} onClose={onClose} />
              </div>
            ))}
          </div>
        </m.div>

        <m.div variants={itemVariants} className="mt-6">
          <EnquiryButton onEnquiry={onEnquiry} className="h-14 w-full text-[16px]" />
        </m.div>
      </div>
    </m.aside>
  );
}

/* -------------------------------- Navbar --------------------------------- */

function NavbarInner() {
  const reduce = useReducedMotion() ?? false;
  const isDesktop = useIsDesktop();
  const router = useRouter();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryLoaded, setEnquiryLoaded] = useState(false);

  const closeMenus = useCallback(() => {
    setMenuOpen(false);
    setOpenItem(null);
  }, []);

  // PERF: stable callbacks, so memoised children (items, cards, drawer content)
  // don't re-render when the navbar re-renders on hover/toggle.
  const openEnquiry = useCallback(() => {
    closeMenus();
    setEnquiryLoaded(true);
    setEnquiryOpen(true);
  }, [closeMenus]);

  const closeEnquiry = useCallback(() => setEnquiryOpen(false), []);

  const handleSearch = useCallback(
    (query: string) => {
      closeMenus();
      router.push(`/search?q=${encodeURIComponent(query)}`);
    },
    [closeMenus, router],
  );

  const menuOpenRef = useRef(false);
  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const toggleItem = useCallback(
    (label: string) => setOpenItem((current) => (current === label ? null : label)),
    [],
  );
  const hoverItem = useCallback((label: string | null) => {
    if (!menuOpenRef.current) setOpenItem(label);
  }, []);
  const toggleMenu = () => {
    setMenuOpen((current) => !current);
    setOpenItem(null);
  };

  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  // Escape-to-close + scroll lock + enquiry chunk warm-up, in one effect
  useEffect(() => {
    if (!menuOpen) return;

    void loadPopup();

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenus();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [menuOpen, closeMenus]);

  const menuLabel = menuOpen
    ? navbarData.accessibility.closeMenu
    : navbarData.accessibility.openMenu;
  const menuButtonClass =
    'items-center justify-center border border-brand-navy/30 text-brand-navy transition-colors duration-300 hover:border-brand-gold hover:bg-brand-gold hover:text-white';

  return (
    <>
      <header
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse' && !menuOpen) setOpenItem(null);
        }}
        className="border-brand-navy/10 fixed inset-x-0 top-0 z-100 border-b bg-white shadow-[0_8px_30px_rgba(23,60,112,0.08)]"
      >
        <div className="mx-auto flex h-19 w-full max-w-[1640px] items-center px-4 sm:px-7 lg:h-17.5 lg:px-[3.2%] 2xl:h-[78.4px] 2xl:max-w-[1836.8px] min-[120rem]:h-[93.1px] min-[120rem]:max-w-[2181.2px] min-[160rem]:h-[116.9px] min-[160rem]:max-w-[2738.8px]">
          <Link
            href={navbarData.logo.href}
            aria-label={navbarData.logo.alt}
            onClick={closeMenus}
            className="relative z-10 flex w-32.5 shrink-0 items-center sm:w-37.5 lg:w-41.25 2xl:w-[184.8px] min-[120rem]:w-[219.5px] min-[160rem]:w-[275.6px]"
          >
            {/* PERF: hover zoom is a CSS transform (was a framer-motion component) */}
            <div className="w-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.035] motion-reduce:transform-none">
              <Image
                src={navbarData.logo.src}
                alt={navbarData.logo.alt}
                width={navbarData.logo.width * 2}
                height={navbarData.logo.height * 2}
                sizes="(min-width: 2560px) 275px, (min-width: 1920px) 220px, (min-width: 1536px) 185px, 165px"
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </Link>

          <div className="ml-auto flex items-center">
            <nav aria-label="Main navigation" className="hidden items-center lg:flex">
              <div className="flex items-center">
                {navbarData.navigation.map((item, index) => (
                  <div
                    key={item.label}
                    className={
                      index > 0
                        ? 'ml-5 xl:ml-7 2xl:ml-9 min-[120rem]:ml-[47.9px] min-[160rem]:ml-[60.1px]'
                        : ''
                    }
                  >
                    <DesktopItem
                      item={item}
                      open={openItem === item.label}
                      onToggle={toggleItem}
                      onHover={hoverItem}
                      onClose={closeMenus}
                      reduce={reduce}
                    />
                  </div>
                ))}
              </div>
            </nav>

            <div className="ml-6 flex shrink-0 items-center 2xl:ml-[26.9px] min-[120rem]:ml-[31.9px] min-[160rem]:ml-[40.1px]">
              <button
                type="button"
                aria-label={menuLabel}
                aria-expanded={menuOpen}
                onClick={toggleMenu}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && !menuOpen) {
                    setMenuOpen(true);
                    setOpenItem(null);
                  }
                }}
                className={`${menuButtonClass} hidden h-10 gap-3 bg-white/10 px-4 text-[14px] tracking-wide lg:flex 2xl:h-[44.8px] 2xl:gap-[13.4px] 2xl:px-[17.9px] 2xl:text-[15.7px] min-[120rem]:h-[53.2px] min-[120rem]:gap-4 min-[120rem]:px-[21.3px] min-[120rem]:text-[18.6px] min-[160rem]:h-[66.8px] min-[160rem]:gap-5 min-[160rem]:px-[26.7px] min-[160rem]:text-[23.4px]`}
              >
                <span>MENU</span>
                <MenuIcon open={menuOpen} />
              </button>
              <button
                type="button"
                aria-label={menuLabel}
                aria-expanded={menuOpen}
                onClick={toggleMenu}
                className={`${menuButtonClass} flex h-11 w-11 rounded-full bg-transparent lg:hidden`}
              >
                <MenuIcon open={menuOpen} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            onClick={closeMenus}
            aria-hidden="true"
            // PERF: own GPU layer; only opacity animates, so the blur isn't recomputed per frame
            style={{ willChange: 'opacity' }}
            className="fixed inset-0 z-110 transform-gpu bg-[#0b1c3a]/60 backdrop-blur-[2px] lg:z-80"
          />
        )}
        {menuOpen && isDesktop && (
          <DesktopDrawer
            key="desktop-menu"
            onClose={closeMenus}
            onEnquiry={openEnquiry}
            onSearch={handleSearch}
            onLeave={closeMenus}
            reduce={reduce}
          />
        )}
        {menuOpen && !isDesktop && (
          <MobileDrawer
            key="mobile-menu"
            openItem={openItem}
            onToggle={toggleItem}
            onClose={closeMenus}
            onEnquiry={openEnquiry}
            onSearch={handleSearch}
            reduce={reduce}
          />
        )}
      </AnimatePresence>

      {enquiryLoaded && <EnquiryModal open={enquiryOpen} onClose={closeEnquiry} />}
    </>
  );
}

export default function Navbar() {
  return (
    <LazyMotion features={domAnimation}>
      <NavbarInner />
    </LazyMotion>
  );
}
