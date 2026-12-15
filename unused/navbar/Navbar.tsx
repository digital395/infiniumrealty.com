'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  useCallback,
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from 'react';
import { navbarData, type FeaturedProject, type NavItem } from '@/data/navbar';

// Loaded only when someone first opens the enquiry form
const EnquiryModal = dynamic(() => import('../../components/common/popup'), { ssr: false });

/* Same wide-screen steps as the hero (100rem = 1600px) */
const WIDE =
  'min-[100rem]:[zoom:1.11] min-[110rem]:[zoom:1.22] min-[120rem]:[zoom:1.333] min-[140rem]:[zoom:1.555] min-[160rem]:[zoom:1.777] min-[200rem]:[zoom:2.222] min-[240rem]:[zoom:2.666]';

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

const navLinkClass =
  'group relative flex items-center whitespace-nowrap py-3 text-[15px] xl:text-[16px] text-[#173c70] transition-colors duration-300 hover:text-[#c18a45]';

const desktopQuery = '(min-width: 64rem)';
const subscribeDesktop = (notify: () => void) => {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const useIsDesktop = () =>
  useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );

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

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      initial={false}
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.25, ease }}
      aria-hidden="true"
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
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
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <motion.path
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
      className={`group bg-brand-gold hover:text-brand-navy inline-flex items-center justify-center gap-3 text-white transition-colors duration-300 hover:bg-white ${className}`}
    >
      <span>Enquire with us</span>
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

function FeaturedCard({ project, onClose }: { project: FeaturedProject; onClose: () => void }) {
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
          sizes="(min-width: 1600px) 500px, 280px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c3a]/90 via-[#0b1c3a]/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3">
          <div className="min-w-0">
            <h3 className="truncate text-[16px] text-white">{project.label}</h3>
            <p className="mt-0.5 truncate text-[12px] leading-snug text-white/75">
              {project.location}
            </p>
          </div>
          <span className="bg-brand-gold flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1">
            <ArrowIcon />
          </span>
        </div>
      </div>
    </SmartLink>
  );
}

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
  const [query, setQuery] = useState('');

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
      <span className="text-brand-gold pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onQueryChange?.(e.target.value);
        }}
        autoFocus={autoFocus}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Search projects, pages…"
        className="focus:border-brand-gold h-12 w-full rounded-none border border-white/15 bg-white/5 pr-24 pl-12 text-[15px] text-white transition-colors outline-none placeholder:text-white/50 focus:bg-white/10 [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="bg-brand-gold absolute top-1/2 right-1.5 h-9 -translate-y-1/2 px-4 text-[13px] text-white transition-colors duration-300 hover:bg-white hover:text-[#173c70]"
      >
        Search
      </button>
    </form>
  );
}

/* --------------------------- Desktop navigation -------------------------- */

type ItemProps = {
  item: NavItem;
  openItem: string | null;
  onToggle: (label: string) => void;
  onHover: (label: string | null) => void;
  onClose: () => void;
  reduce: boolean;
};

function DesktopItem({ item, openItem, onToggle, onHover, onClose, reduce }: ItemProps) {
  const open = openItem === item.label;
  const mega = item.variant === 'mega-menu';
  // Touch taps must not count as hover, or the tap would open and then close the menu
  const hover = (label: string | null) => (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') onHover(label);
  };

  if (!item.children?.length) {
    return (
      <div onPointerEnter={hover(null)}>
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="group text-brand-navy hover:text-brand-gold relative inline-flex items-center px-2 py-2 text-[16px] transition-colors duration-300"
        >
          <span>{item.label}</span>
          <span className="bg-brand-gold absolute right-2 bottom-1 left-2 h-[2px] origin-left scale-x-0 rounded-full group-hover:scale-x-100" />
        </SmartLink>
      </div>
    );
  }

  const triggerClass = `${navLinkClass} text-brand-navy hover:text-brand-gold`;
  const underline = (
    <motion.span
      className="bg-brand-gold absolute bottom-1 left-0 h-0.5 rounded-full"
      initial={false}
      animate={{ width: open ? '100%' : '0%' }}
      whileHover={mega ? { width: '100%' } : undefined}
      transition={{ duration: 0.25 }}
    />
  );
  const motionProps = {
    variants: dropdownVariants,
    initial: 'hidden',
    animate: 'visible',
    exit: 'exit',
    transition: reduce ? { duration: 0 } : undefined,
  };

  return (
    <div className="flex items-center gap-1" onPointerEnter={hover(item.label)}>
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
            className="text-brand-navy hover:bg-brand-gold/10 hover:text-brand-gold flex h-8 w-8 items-center justify-center rounded-full transition-colors"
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
            className={`${triggerClass} gap-2`}
          >
            {item.label}
            <ChevronIcon open={open} />
            {underline}
          </button>
        </div>
      )}

      <AnimatePresence>
        {open && !mega && (
          <motion.div
            key="dropdown"
            {...motionProps}
            className="bg-brand-navy absolute top-full z-120 mt-2 w-57.5 -translate-x-1/2 overflow-hidden border-t border-white/10 p-2 shadow-xl backdrop-blur-xl"
          >
            {item.children.map((child) => (
              <SmartLink
                key={child.label}
                href={child.href}
                onClick={onClose}
                className="flex min-h-11 items-center justify-between rounded-md px-3 text-[14px] text-white/90 transition-colors hover:bg-white/10 hover:text-[#e8bd88]"
              >
                {child.label}
                <ArrowIcon className="text-brand-gold" />
              </SmartLink>
            ))}
          </motion.div>
        )}

        {open && mega && (
          <motion.div
            key="mega"
            {...motionProps}
            className="bg-brand-navy absolute top-full left-1/2 z-[110] hidden w-[min(1050px,calc(100vw-48px))] -translate-x-1/2 border-t border-white/10 shadow-2xl shadow-black/20 backdrop-blur-2xl lg:block"
          >
            <div className="grid grid-cols-3 gap-0 px-8 py-7">
              {item.children.map((category, index) => (
                <div
                  key={category.label}
                  className={`min-w-0 ${index > 0 ? 'border-l border-white/10 pl-8' : ''} ${index < (item.children?.length ?? 0) - 1 ? 'pr-8' : ''}`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="bg-brand-gold h-0.5 w-6 shrink-0" />
                    <h3 className="text-brand-gold text-[16px] font-medium whitespace-nowrap">
                      {category.label}
                    </h3>
                  </div>
                  <ul className="space-y-3.5">
                    {category.children?.map((project) => (
                      <li key={project.label}>
                        <SmartLink
                          href={project.href}
                          onClick={onClose}
                          className="group hover:text-brand-gold flex items-center gap-3 text-[15px] leading-none font-normal whitespace-nowrap text-white/95 transition-all duration-200 hover:translate-x-1"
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------- Drawers --------------------------------- */

type DrawerProps = {
  onClose: () => void;
  onEnquiry: () => void;
  onSearch: (query: string) => void;
};

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <span className="bg-brand-gold h-[2px] w-4" />
      <span className="text-brand-gold text-[11px] tracking-[0.12em] uppercase">{children}</span>
    </div>
  );
}

function SearchResults({ query, onClose }: { query: string; onClose: () => void }) {
  const all: readonly NavItem[] = [...navbarData.navigation, ...navbarData.menuNavigation];
  const pages = all.filter((item) => item.label.toLowerCase().includes(query));
  const projects = navbarData.featuredProjects.filter((p) => p.label.toLowerCase().includes(query));

  if (!pages.length && !projects.length) {
    return (
      <div className="flex min-h-[90px] items-center justify-center">
        <div className="text-center">
          <p className="text-[14px] text-white/80">No results found</p>
          <p className="mt-1 text-[11px] text-white/40">
            Try searching for another page or project.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {pages.length > 0 && (
        <div>
          <SectionLabel>Pages</SectionLabel>
          <div className="flex flex-col">
            {pages.map((item) => (
              <SmartLink
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="group flex items-center justify-between border-b border-white/10 py-3 text-[15px] text-white transition-all hover:pl-2 hover:text-[#e8bd88]"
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

function DesktopDrawer({
  onClose,
  onEnquiry,
  onSearch,
  onLeave,
  reduce,
}: DrawerProps & { onLeave: () => void; reduce: boolean }) {
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();

  return (
    <motion.aside
      aria-label="Menu"
      variants={drawerVariants}
      initial={reduce ? false : 'hidden'}
      animate="visible"
      exit="exit"
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onLeave();
      }}
      className={`bg-brand-navy fixed inset-y-0 right-0 z-[120] hidden h-dvh w-[560px] max-w-[90vw] flex-col shadow-[-20px_0_60px_rgba(11,28,58,0.45)] lg:flex min-[100rem]:h-auto ${WIDE}`}
    >
      <div className="flex h-[70px] shrink-0 items-center justify-end border-b border-[#173c70]/10 bg-white px-6">
        <button
          type="button"
          aria-label={navbarData.accessibility.closeMenu}
          onClick={onClose}
          className="border-brand-navy/30 text-brand-navy hover:border-brand-gold hover:bg-brand-gold flex h-[40px] items-center justify-center gap-3 rounded-full border bg-transparent px-5 text-[14px] tracking-wide transition-all duration-300 hover:text-white"
        >
          <span>MENU</span>
          <MenuIcon open />
        </button>
      </div>
      <div className="from-brand-gold to-brand-gold h-1 w-full shrink-0 bg-gradient-to-r via-[#e8bd88]" />

      <div className="flex-1 overflow-y-auto overscroll-contain px-7 py-7 xl:px-8">
        <motion.div variants={itemVariants} className="mb-5">
          <SearchBox onSearch={onSearch} onQueryChange={setQuery} autoFocus />
        </motion.div>

        {search ? (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-navy w-full border border-white/10 p-4"
          >
            <SearchResults query={search} onClose={onClose} />
          </motion.div>
        ) : (
          <>
            <motion.div variants={itemVariants}>
              <div className="mb-4 flex items-center gap-3">
                <span className="bg-brand-gold h-[2px] w-5" />
                <h2 className="text-brand-gold text-[14px] tracking-[0.12em] uppercase">
                  Quick Links
                </h2>
              </div>
              <nav aria-label="More pages" className="flex flex-col">
                {navbarData.menuNavigation.map((item) => (
                  <motion.div key={item.label} variants={itemVariants}>
                    <SmartLink
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-center justify-between border-b border-white/10 py-3 text-[17px] text-white transition-all duration-300 hover:pl-2 hover:text-[#e8bd88]"
                    >
                      <span>{item.label}</span>
                      <ArrowIcon className="text-brand-gold opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
                    </SmartLink>
                  </motion.div>
                ))}
              </nav>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="bg-brand-gold h-[2px] w-5" />
                  <h2 className="text-brand-gold text-[16px]">Featured Projects</h2>
                </div>
                <SmartLink
                  href="/projects"
                  onClick={onClose}
                  className="text-[14px] text-white transition-colors hover:text-[#e8bd88]"
                >
                  View all
                </SmartLink>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {navbarData.featuredProjects.map((project) => (
                  <motion.div key={project.label} variants={itemVariants}>
                    <FeaturedCard project={project} onClose={onClose} />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-7">
              <EnquiryButton onEnquiry={onEnquiry} className="h-12 w-full text-[15px]" />
            </motion.div>
          </>
        )}
      </div>
    </motion.aside>
  );
}

function MobileItem({ item, openItem, onToggle, onClose, reduce }: Omit<ItemProps, 'onHover'>) {
  const open = openItem === item.label;

  if (!item.children?.length) {
    return (
      <motion.div variants={itemVariants}>
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="flex min-h-[52px] items-center justify-between border-b border-white/10 text-[18px] font-semibold text-white transition-colors hover:text-[#e8bd88]"
        >
          {item.label}
          <ArrowIcon className="text-brand-gold" />
        </SmartLink>
      </motion.div>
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
    'flex flex-1 items-center self-stretch text-[18px] font-semibold text-white transition-colors hover:text-[#e8bd88]';

  return (
    <motion.div variants={itemVariants} className="border-b border-white/10">
      <div className="flex min-h-[52px] items-center justify-between">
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
          <motion.div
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
                      <p className="text-brand-gold text-[14px] font-semibold">{child.label}</p>
                    </div>
                    {child.children.map((grandChild) => link(grandChild, 'pl-7'))}
                  </div>
                ) : (
                  link(child, '')
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function MobileDrawer({
  openItem,
  onToggle,
  onClose,
  onEnquiry,
  onSearch,
  reduce,
}: DrawerProps & { openItem: string | null; onToggle: (label: string) => void; reduce: boolean }) {
  const items: readonly NavItem[] = [...navbarData.navigation, ...navbarData.menuNavigation];

  return (
    <motion.aside
      aria-label="Menu"
      variants={drawerVariants}
      initial={reduce ? false : 'hidden'}
      animate="visible"
      exit="exit"
      className="fixed inset-y-0 right-0 z-[120] flex h-dvh w-[90%] max-w-[380px] flex-col bg-[#142f59] shadow-[-20px_0_60px_rgba(11,28,58,0.45)] lg:hidden"
    >
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[#173c70]/10 bg-white px-5">
        <Link
          href={navbarData.logo.href}
          aria-label={navbarData.logo.alt}
          onClick={onClose}
          className="w-[120px]"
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
          className="border-brand-navy text-brand-navy hover:border-brand-gold hover:bg-brand-gold flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 hover:text-white"
        >
          <MenuIcon open />
        </button>
      </div>
      <div className="from-brand-gold to-brand-gold h-1 w-full shrink-0 bg-gradient-to-r via-[#e8bd88]" />

      <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-4 pb-8">
        <motion.div variants={itemVariants} className="mb-3">
          <SearchBox onSearch={onSearch} />
        </motion.div>

        <nav aria-label="Mobile navigation">
          {items.map((item) => (
            <MobileItem
              key={item.label}
              item={item}
              openItem={openItem}
              onToggle={onToggle}
              onClose={onClose}
              reduce={reduce}
            />
          ))}
        </nav>

        <motion.div variants={itemVariants} className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="bg-brand-gold h-0.5 w-5" />
              <h2 className="text-brand-gold text-[16px]">Featured projects</h2>
            </div>
            <SmartLink href="/projects" onClick={onClose} className="text-[14px] text-white">
              View all
            </SmartLink>
          </div>
          <div className="-mx-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto px-5 pb-2 [&::-webkit-scrollbar]:hidden">
            {navbarData.featuredProjects.map((project) => (
              <div key={project.label} className="w-[72%] shrink-0 snap-start">
                <FeaturedCard project={project} onClose={onClose} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-6">
          <EnquiryButton onEnquiry={onEnquiry} className="h-14 w-full text-[16px]" />
        </motion.div>
      </div>
    </motion.aside>
  );
}

/* -------------------------------- Navbar --------------------------------- */

export default function Navbar() {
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

  const openEnquiry = () => {
    closeMenus();
    setEnquiryLoaded(true);
    setEnquiryOpen(true);
  };

  const handleSearch = (query: string) => {
    closeMenus();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const toggleItem = (label: string) =>
    setOpenItem((current) => (current === label ? null : label));
  const hoverItem = (label: string | null) => {
    if (!menuOpen) setOpenItem(label);
  };
  const toggleMenu = () => {
    setMenuOpen((current) => !current);
    setOpenItem(null);
  };

  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeMenus]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const menuLabel = menuOpen
    ? navbarData.accessibility.closeMenu
    : navbarData.accessibility.openMenu;
  const menuButtonClass =
    'items-center justify-center border border-brand-navy/30 text-brand-navy transition-all duration-300 hover:border-brand-gold hover:bg-brand-gold hover:text-white';

  return (
    <>
      <header
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse' && !menuOpen) setOpenItem(null);
        }}
        className={`font-secondary border-brand-navy/10 fixed inset-x-0 top-0 z-[100] border-b bg-white shadow-[0_8px_30px_rgba(23,60,112,0.08)] ${WIDE}`}
      >
        <div className="mx-auto flex h-[76px] w-full max-w-[1640px] items-center px-4 sm:px-7 lg:h-[70px] lg:px-[3.2%]">
          <Link
            href={navbarData.logo.href}
            aria-label={navbarData.logo.alt}
            onClick={closeMenus}
            className="relative z-10 flex w-[130px] shrink-0 items-center sm:w-[150px] lg:w-[165px]"
          >
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.035 }}
              transition={{ duration: 0.3, ease }}
            >
              <Image
                src={navbarData.logo.src}
                alt={navbarData.logo.alt}
                width={navbarData.logo.width * 2}
                height={navbarData.logo.height * 2}
                sizes="(min-width: 1600px) 440px, 165px"
                priority
                className="h-auto w-full object-contain"
              />
            </motion.div>
          </Link>

          <div className="ml-auto flex items-center">
            <nav aria-label="Main navigation" className="hidden items-center lg:flex">
              <div className="flex items-center">
                {navbarData.navigation.map((item, index) => (
                  <div key={item.label} className={index > 0 ? 'ml-5 xl:ml-7 2xl:ml-9' : ''}>
                    <DesktopItem
                      item={item}
                      openItem={openItem}
                      onToggle={toggleItem}
                      onHover={hoverItem}
                      onClose={closeMenus}
                      reduce={reduce}
                    />
                  </div>
                ))}
              </div>
            </nav>

            <div className="ml-6 flex shrink-0 items-center">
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
                className={`${menuButtonClass} hidden h-[40px] gap-3 bg-white/10 px-4 text-[14px] tracking-wide lg:flex`}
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
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            onClick={closeMenus}
            aria-hidden="true"
            className="fixed inset-0 z-[110] bg-[#0b1c3a]/60 backdrop-blur-[2px] lg:z-[80]"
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

      {enquiryLoaded && <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />}
    </>
  );
}
