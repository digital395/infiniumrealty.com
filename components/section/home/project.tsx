'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, MapPin } from 'lucide-react';
import { isLeadValid } from '@/utils/LeadVerification';

export type ProjectItem = {
  id: number;
  name: string;
  salesforceName: string;
  price?: string;
  tagline: string;
  description: string;
  location: string;
  amenities: string | null;
  status: 'ONGOING' | 'COMPLETED';
  image: string;
  brochure: string;
  link: string;
};

export type ProjectsData = {
  eyebrow: string;
  title: { lineOne: string; highlight: string };
  description: string;
  categories: readonly { label: string; status: 'ALL' | 'ONGOING' | 'COMPLETED' }[];
  labels: {
    soldOut: string;
    brochure: string;
    explore: string;
    viewAll: string;
    viewAllHref: string;
    previous: string;
    next: string;
  };
  items: readonly ProjectItem[];
};


const loadPopup = () => import('@/components/common/popup');
const EnquiryModal = dynamic(loadPopup, { ssr: false });

const AUTOPLAY_MS = 5000;
const SHOWCASE_SIZES = '(max-width: 1919px) 100vw, 1800px';


export default function ProjectsSection({ data }: { data: ProjectsData }) {
  const { eyebrow, title, description, categories, labels, items } = data;

  const sectionRef = useRef<HTMLElement>(null);
  const [activeStatus, setActiveStatus] = useState<'ALL' | 'ONGOING' | 'COMPLETED'>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [hovered, setHovered] = useState(false);

  const [modalMounted, setModalMounted] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedBrochure, setSelectedBrochure] = useState<string | undefined>();
  const [selectedProjectName, setSelectedProjectName] = useState('');

  const filtered = useMemo(
    () => (activeStatus === 'ALL' ? items : items.filter((p) => p.status === activeStatus)),
    [items, activeStatus],
  );

  const total = filtered.length;
  const current = filtered[activeIndex];
  const next = total > 1 ? filtered[(activeIndex + 1) % total] : undefined;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      rootMargin: '200px 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (total <= 1 || !onScreen || hovered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActiveIndex((i) => (i === total - 1 ? 0 : i + 1)), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [activeIndex, total, onScreen, hovered]);

  const previous = () => setActiveIndex((i) => (i === 0 ? total - 1 : i - 1));
  const goNext = () => setActiveIndex((i) => (i === total - 1 ? 0 : i + 1));

  const changeCategory = (status: 'ALL' | 'ONGOING' | 'COMPLETED') => {
    setActiveStatus(status);
    setActiveIndex(0);
  };

  const handleBrochureClick = (project: ProjectItem) => {
    if (isLeadValid()) {
      window.open(project.brochure, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedBrochure(project.brochure);
    setSelectedProjectName(project.salesforceName);
    setModalMounted(true);
    setEnquiryOpen(true);
  };

  if (!current) return null;

  const progress = ((activeIndex + 1) / total) * 100;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      <section
        ref={sectionRef}
        className="w-full overflow-hidden bg-white px-3 py-10 sm:px-5 sm:py-12 lg:px-8 lg:py-16 min-[120rem]:px-12 min-[120rem]:py-24 min-[160rem]:px-20 min-[160rem]:py-32"
      >
        <div className="relative mx-auto w-full max-w-375 overflow-hidden rounded-[18px] border border-[#27344b]/15 bg-white shadow-[0_25px_80px_-35px_rgba(39,52,75,0.32)] sm:rounded-[22px] lg:rounded-[28px] min-[120rem]:max-w-450 min-[120rem]:rounded-[36px] min-[160rem]:max-w-600 min-[160rem]:rounded-[48px]">
          <div className="pointer-events-none absolute inset-px rounded-[17px] border border-[#bb8753]/10 sm:rounded-[21px] lg:rounded-[27px] min-[120rem]:rounded-[35px] min-[160rem]:rounded-[47px]" />

          <div className="relative px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-12 xl:px-12 min-[120rem]:px-16 min-[120rem]:py-16 min-[160rem]:px-24 min-[160rem]:py-24">
            <div className="flex flex-col justify-between gap-6 border-b border-[#27344b]/15 pb-6 sm:gap-8 md:flex-row md:items-end lg:pb-8 min-[160rem]:pb-12">
              <div className="max-w-175 min-[120rem]:max-w-250 min-[160rem]:max-w-350">
                <div className="mb-4 flex items-center gap-3 min-[120rem]:mb-6 min-[160rem]:mb-8 min-[160rem]:gap-5">
                  <span className="relative flex items-center">
                    <span className="h-px w-10 bg-[#bb8753] min-[120rem]:w-14 min-[160rem]:w-20" />
                    <span className="absolute left-0 h-1.25 w-1.25 rounded-full bg-[#bb8753] min-[160rem]:h-2 min-[160rem]:w-2" />
                  </span>
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#27344b] uppercase sm:text-xs min-[120rem]:text-sm min-[160rem]:text-xl">
                    {eyebrow}
                  </p>
                  <span className="h-px w-5 bg-[#27344b]/20 min-[160rem]:w-8" />
                </div>

                <h2 className="text-[28px] leading-[1.12] tracking-[-0.8px] text-[#27344b] min-[400px]:text-[31px] sm:text-[38px] md:text-[42px] lg:text-[49px] min-[120rem]:text-[68px] min-[160rem]:text-[96px]">
                  {title.lineOne}
                  <br className="hidden sm:block" />
                  <span className="sm:hidden"> </span>
                  <span className="relative inline-block text-[#bb8753]">
                    {title.highlight}
                    <span className="absolute -bottom-1 left-0 h-px w-[42%] bg-[#bb8753]/50" />
                  </span>
                </h2>
              </div>

              <div className="relative max-w-97.5 pb-1 pl-4 min-[120rem]:max-w-135 min-[160rem]:max-w-190 min-[160rem]:pl-6">
                <span className="absolute top-0 bottom-0 left-0 w-px bg-[#bb8753]/50" />
                <p className="text-[10px] leading-[1.9] tracking-[0.09em] text-[#27344b]/70 sm:text-xs min-[120rem]:text-base min-[160rem]:text-2xl">
                  {description}
                </p>
              </div>
            </div>

            <div
              role="tablist"
              className="scrollbar-hide mt-6 flex w-full justify-start gap-2 overflow-x-auto pb-2 sm:mt-7 min-[120rem]:mt-10 min-[120rem]:gap-3 min-[160rem]:mt-14 min-[160rem]:gap-4"
            >
              {categories.map((category) => {
                const isActive = activeStatus === category.status;
                return (
                  <button
                    key={category.status}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => changeCategory(category.status)}
                    className={`group relative min-h-8.5 flex-none overflow-hidden border px-5 py-1.5 text-[9px] font-medium tracking-[0.06em] whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-300 sm:min-h-10 lg:text-[16px] min-[120rem]:min-h-14 min-[120rem]:px-8 min-[120rem]:text-[20px] min-[160rem]:min-h-20 min-[160rem]:px-12 min-[160rem]:text-[28px] ${
                      isActive
                        ? 'border-[#27344b] bg-[#27344b] text-white shadow-[0_6px_18px_-12px_rgba(39,52,75,0.7)]'
                        : 'border-[#27344b]/15 bg-white text-[#27344b] hover:border-[#bb8753]/60 hover:text-[#bb8753] hover:shadow-[0_6px_18px_-12px_rgba(39,52,75,0.5)]'
                    }`}
                  >
                    <span
                      className={`absolute top-0 right-0 left-0 h-0.5 origin-left bg-[#bb8753] transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                    {category.label}
                    {isActive && (
                      <span className="absolute right-2 bottom-0 left-2 h-0.5 bg-[#bb8753]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="group/showcase relative mt-3 w-full overflow-hidden rounded-xl border border-[#27344b]/20 bg-[#27344b] shadow-[0_30px_70px_-30px_rgba(39,52,75,0.55)] sm:aspect-16/8 sm:min-h-0 md:aspect-16/7 lg:aspect-16/6 xl:aspect-16/5.5 min-[120rem]:mt-5 min-[120rem]:rounded-2xl min-[160rem]:mt-8 min-[160rem]:rounded-3xl"
            >
              <div className="relative h-75 w-full overflow-hidden sm:absolute sm:inset-0 sm:h-full">
                <div className="pointer-events-none absolute inset-2 z-10 rounded-lg border border-white/15 min-[160rem]:inset-4 min-[160rem]:rounded-2xl" />

                <Image
                  key={current.image}
                  src={current.image}
                  alt={current.name}
                  fill
                  sizes={SHOWCASE_SIZES}
                  className="object-cover transition-transform duration-1200 ease-out group-hover/showcase:scale-[1.035]"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#27344b]/95 via-[#27344b]/20 to-transparent sm:from-[#27344b]/75 sm:via-[#27344b]/5 lg:bg-linear-to-r lg:from-[#27344b]/20 lg:via-transparent lg:to-[#27344b]/60" />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#bb8753]/10 via-transparent to-transparent" />

                <div className="absolute top-5 left-5 z-20 rounded-full border border-white/30 bg-white/40 px-4 py-2.5 shadow-[0_8px_25px_-10px_rgba(0,0,0,0.4)] backdrop-blur-md sm:top-6 sm:left-6 min-[120rem]:top-8 min-[120rem]:left-8 min-[120rem]:px-6 min-[120rem]:py-3.5 min-[160rem]:top-12 min-[160rem]:left-12 min-[160rem]:px-8 min-[160rem]:py-5">
                  <div className="flex items-center gap-2.5 min-[120rem]:gap-3 min-[160rem]:gap-4">
                    {current.status === 'ONGOING' && (
                      <span className="relative flex h-1.5 w-1.5 min-[120rem]:h-2.5 min-[120rem]:w-2.5 min-[160rem]:h-3 min-[160rem]:w-3">
                        <span className="bg-brand-gold absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none" />
                        <span className="bg-brand-gold relative inline-flex h-full w-full rounded-full" />
                      </span>
                    )}
                    <span className="text-brand-navy text-[9px] font-medium tracking-[0.14em] uppercase sm:text-[10px] min-[120rem]:text-[13px] min-[160rem]:text-[18px]">
                      {current.status}
                    </span>
                  </div>
                </div>
              </div>

              {onScreen && next && next.image !== current.image && (
                <div aria-hidden className="hidden">
                  <Image
                    src={next.image}
                    alt=""
                    width={1500}
                    height={750}
                    sizes={SHOWCASE_SIZES}
                    loading="eager"
                    fetchPriority="low"
                  />
                </div>
              )}

              <div className="relative z-20 w-full rounded-none border border-white/20 border-t-white/30 bg-white/12 p-3 text-white shadow-[0_20px_55px_-20px_rgba(0,0,0,0.7)] sm:absolute sm:right-3 sm:bottom-3 sm:left-auto sm:w-[min(330px,45%)] sm:rounded-[7px] sm:backdrop-blur-md md:right-4 md:bottom-4 lg:w-[30%] lg:max-w-87.5 min-[120rem]:right-8 min-[120rem]:bottom-8 min-[120rem]:max-w-125 min-[120rem]:rounded-xl min-[120rem]:p-6 min-[160rem]:right-12 min-[160rem]:bottom-12 min-[160rem]:max-w-180 min-[160rem]:p-10">
                <span className="absolute top-0 right-0 h-0.5 w-10 bg-[#bb8753] min-[160rem]:w-16" />
                <span className="absolute top-0 right-0 h-6 w-px bg-[#bb8753]/50 min-[160rem]:h-10" />

                <div className="flex items-start justify-between gap-2">
                  <h3 className="min-w-0 text-[16px] leading-tight tracking-[-0.2px] text-white sm:text-[17px] md:text-[19px] lg:text-[16px] min-[120rem]:text-[24px] min-[160rem]:text-[36px]">
                    {current.name}
                  </h3>
                  {(current.status === 'COMPLETED' || current.price) && (
                    <span className="bg-brand-gold shrink-0 rounded-[3px] px-2 py-0.5 text-[13px] leading-snug font-bold text-white md:text-[14px] min-[120rem]:px-3 min-[120rem]:py-1 min-[120rem]:text-[18px] min-[160rem]:text-[26px]">
                      {current.status === 'COMPLETED' ? labels.soldOut : current.price}
                    </span>
                  )}
                </div>

                <div className="mt-1.5 flex items-center gap-1 min-[120rem]:mt-3">
                  <div className="h-px w-6 bg-[#bb8753] min-[160rem]:w-10" />
                  <div className="h-0.75 w-0.75 rounded-full bg-[#bb8753] min-[160rem]:h-1.5 min-[160rem]:w-1.5" />
                </div>

                <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug tracking-wide text-white/80 min-[120rem]:mt-2 min-[120rem]:text-[16px] min-[160rem]:text-[24px]">
                  {current.description}
                </p>

                <div className="mt-1.5 flex items-center gap-2 border-t border-b border-white/10 py-1.5 text-[11px] text-white/80 md:text-[12px] min-[120rem]:mt-3 min-[120rem]:py-3 min-[120rem]:text-[15px] min-[160rem]:text-[22px]">
                  <span className="flex shrink-0 items-center gap-1">
                    <MapPin
                      className="h-3 w-3 shrink-0 text-[#bb8753] min-[120rem]:h-4 min-[120rem]:w-4 min-[160rem]:h-6 min-[160rem]:w-6"
                      aria-hidden
                    />
                    {current.location}
                  </span>
                  {current.amenities && (
                    <>
                      <span className="h-4 w-px shrink-0 bg-white/20" />
                      <span className="min-w-0 truncate">{current.amenities}</span>
                    </>
                  )}
                </div>

                <div className="mt-2 grid grid-cols-2 gap-1.5 min-[120rem]:mt-4 min-[120rem]:gap-3 min-[160rem]:gap-4">
                  <button
                    type="button"
                    onClick={() => handleBrochureClick(current)}
                    onPointerEnter={loadPopup}
                    onTouchStart={loadPopup}
                    onFocus={loadPopup}
                    className="group/button flex min-h-8 items-center justify-center gap-1 border border-[#bb8753] bg-transparent px-1 text-center text-[11px] tracking-wide text-white uppercase transition-colors duration-300 hover:bg-[#bb8753] min-[120rem]:min-h-12 min-[120rem]:text-[15px] min-[160rem]:min-h-16 min-[160rem]:text-[22px]"
                  >
                    {labels.brochure}
                    <ArrowUpRight
                      aria-hidden
                      className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 min-[120rem]:h-4 min-[120rem]:w-4 min-[160rem]:h-6 min-[160rem]:w-6"
                    />
                  </button>

                  <Link
                    href={current.link}
                    className="group/button flex min-h-8 items-center justify-center gap-1 border border-[#bb8753] bg-[#bb8753] px-1 text-center text-[11px] tracking-wide text-white uppercase transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#27344b] min-[120rem]:min-h-12 min-[120rem]:text-[15px] min-[160rem]:min-h-16 min-[160rem]:text-[22px]"
                  >
                    {labels.explore}
                    <ArrowUpRight
                      aria-hidden
                      className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 min-[120rem]:h-4 min-[120rem]:w-4 min-[160rem]:h-6 min-[160rem]:w-6"
                    />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-5 sm:mt-7 sm:flex-row sm:items-center sm:justify-between min-[120rem]:mt-10 min-[160rem]:mt-14">
              <div className="order-2 flex w-full items-center gap-3 sm:order-1 sm:max-w-[65%] sm:flex-1">
                <span className="text-[9px] font-medium tracking-widest text-[#27344b] min-[120rem]:text-xs min-[160rem]:text-lg">
                  {pad(activeIndex + 1)}
                </span>
                <div className="relative h-0.5 flex-1 overflow-hidden bg-[#27344b]/12 min-[160rem]:h-1">
                  <div
                    className="absolute top-0 left-0 h-full w-full origin-left bg-[#bb8753] shadow-[0_0_12px_rgba(187,135,83,0.5)] transition-transform duration-500"
                    style={{ transform: `scaleX(${progress / 100})` }}
                  />
                </div>
                <span className="text-[9px] tracking-widest text-[#27344b]/45 min-[120rem]:text-xs min-[160rem]:text-lg">
                  {pad(total)}
                </span>
              </div>

              <div className="order-1 flex items-center justify-between gap-3 sm:order-2 sm:justify-end min-[160rem]:gap-5">
                <div className="flex items-center gap-2 min-[160rem]:gap-3">
                  <button
                    type="button"
                    onClick={previous}
                    aria-label={labels.previous}
                    className="group flex h-10 w-10 items-center justify-center border border-[#27344b]/15 bg-white text-[#27344b] shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)] transition-colors duration-300 hover:border-[#27344b] hover:bg-[#27344b] hover:text-white min-[120rem]:h-14 min-[120rem]:w-14 min-[160rem]:h-20 min-[160rem]:w-20"
                  >
                    <ChevronLeft
                      aria-hidden
                      className="h-4.75 w-4.75 transition-transform duration-300 group-hover:-translate-x-0.5 min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-9 min-[160rem]:w-9"
                    />
                  </button>

                  <div className="flex h-10 min-w-12 items-center justify-center border border-[#27344b]/15 bg-white px-2 text-sm font-medium tracking-wide text-[#27344b] shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)] min-[120rem]:h-14 min-[120rem]:min-w-16 min-[120rem]:text-lg min-[160rem]:h-20 min-[160rem]:min-w-24 min-[160rem]:text-2xl">
                    {pad(activeIndex + 1)}
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label={labels.next}
                    className="group flex h-10 w-10 items-center justify-center border border-[#27344b]/15 bg-white text-[#27344b] shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)] transition-colors duration-300 hover:border-[#27344b] hover:bg-[#27344b] hover:text-white min-[120rem]:h-14 min-[120rem]:w-14 min-[160rem]:h-20 min-[160rem]:w-20"
                  >
                    <ChevronRight
                      aria-hidden
                      className="h-4.75 w-4.75 transition-transform duration-300 group-hover:translate-x-0.5 min-[120rem]:h-6 min-[120rem]:w-6 min-[160rem]:h-9 min-[160rem]:w-9"
                    />
                  </button>
                </div>

                <Link
                  href={labels.viewAllHref}
                  className="group relative flex min-h-10 items-center justify-center gap-1.5 overflow-hidden border border-[#bb8753] bg-[#bb8753] px-4 text-[9px] font-medium tracking-[0.08em] text-white uppercase shadow-[0_10px_25px_-15px_rgba(187,135,83,0.8)] transition-colors duration-300 hover:border-[#27344b] hover:bg-[#27344b] sm:px-5 sm:text-[10px] min-[120rem]:min-h-14 min-[120rem]:px-8 min-[120rem]:text-[13px] min-[160rem]:min-h-20 min-[160rem]:px-12 min-[160rem]:text-[18px]"
                >
                  <span className="relative z-10">{labels.viewAll}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[120rem]:h-5 min-[120rem]:w-5 min-[160rem]:h-7 min-[160rem]:w-7"
                  />
                  <span className="absolute top-0 right-0 h-px w-8 bg-white/60" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {modalMounted && (
        <EnquiryModal
          open={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
          isDownload
          brochureUrl={selectedBrochure}
          projectName={selectedProjectName}
        />
      )}
    </>
  );
}
