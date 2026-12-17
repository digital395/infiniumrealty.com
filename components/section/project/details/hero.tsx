'use client';

import dynamic from 'next/dynamic';
import Image, { getImageProps } from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { isLeadValid } from '@/utils/LeadVerification';

const loadPopup = () => import('@/components/common/popup');
const EnquiryModal = dynamic(loadPopup, { ssr: false });

interface ProjectBannerProps {
  project: {
    hero?: {
      bannerImage: string;
      mobileBannerImage?: string;
      desktopBannerImage?: string;
      logo?: string;
      eyebrow?: string;
      title?: string;
      location?: string;
      bhkText?: string;
      reraNumber?: string;
      brochureUrl?: string; // PDF / drive link
      highlightsUrl?: string; // anchor (#highlights), page link or PDF
      walkthroughVideoUrl?: string; // YouTube
      topReasonsVideoUrl?: string; // YouTube
      modelHouseVideoUrl?: string; // YouTube
    };

    overview?: {
      stats?: {
        value: string;
        label: string;
      }[];
    };
  };
}

/* ---------------------------------------------------------
   Helpers
--------------------------------------------------------- */

/** Extracts the YouTube video id from any common link. Returns null if invalid. */
function getYoutubeId(url?: string): string | null {
  if (!url) return null;

  try {
    const u = new URL(url.trim());
    let id: string | null = null;

    if (u.hostname.includes('youtu.be')) {
      id = u.pathname.slice(1);
    } else if (u.hostname.includes('youtube.com')) {
      if (u.pathname === '/watch') id = u.searchParams.get('v');
      else if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2];
      else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2];
      else if (u.pathname.startsWith('/live/')) id = u.pathname.split('/')[2];
    }

    return id || null;
  } catch {
    return null;
  }
}

const PlayIcon = ({ className = 'h-3 w-3' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
  </svg>
);

const HighlightIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="h-4 w-4 shrink-0"
  >
    <path d="m12 3 2.4 5.6L20 9.3l-4.4 3.9 1.3 5.8L12 16l-4.9 3 1.3-5.8L4 9.3l5.6-.7L12 3Z" />
  </svg>
);

const PinIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="text-brand-gold h-3.5 w-3.5 shrink-0"
  >
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

/* One premium gold button style, shared by all CTAs.
   Phone: compact (h-11, 10px). sm and up: original size (h-14, 11px). */
const goldBtn =
  'group relative inline-flex h-11 w-fit cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[linear-gradient(135deg,#e6c08f_0%,#bb8753_48%,#97683a_100%)] text-[10px] font-semibold tracking-[0.16em] whitespace-nowrap text-white uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_14px_30px_-14px_rgba(187,135,83,0.75)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_22px_46px_-12px_rgba(187,135,83,0.95)] active:translate-y-0 sm:h-14 sm:text-[11px] sm:tracking-[0.22em] sm:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_18px_40px_-14px_rgba(187,135,83,0.75)]';

/* Inner hairline + shimmer sweep (place inside any gold button) */
function GoldFx() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0.5 rounded-full border border-white/35 transition-colors duration-500 group-hover:border-white/65 sm:inset-0.75"
      />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[450%]"
      />
    </>
  );
}

const btnText = 'relative flex items-center gap-2.5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]';

/* ---------------------------------------------------------
   Component
--------------------------------------------------------- */

export default function ProjectBanner({ project }: ProjectBannerProps) {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeVideo, setActiveVideo] = useState<{ title: string; src: string } | null>(null);
  const [modalMode, setModalMode] = useState<'visit' | 'brochure' | null>(null);

  const hero = project.hero;
  // const projectName = hero?.title?.replace(/\n/g, ' ') ?? '';

  const handleSiteVisitClick = () => {
    // Always collect the lead, no 24h check
    setModalMode('visit');
  };

  const handleBrochureClick = () => {
    if (!hero?.brochureUrl) return;

    if (isLeadValid()) {
      // Lead already submitted within the last 24 hours
      window.open(hero.brochureUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setModalMode('brochure');
  };

  useEffect(() => {
    setMounted(true);

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Video modal: close on Escape + lock body scroll while open */
  const closeVideo = useCallback(() => setActiveVideo(null), []);

  useEffect(() => {
    if (!activeVideo) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeVideo();
    };

    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeVideo, closeVideo]);

  if (!hero) return null;

  // Delay is an inline style: Tailwind can't generate classes from dynamic strings.
  const revealClass = `transition-all duration-1000 ease-out ${
    mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
  }`;
  const delay = (ms: number) => ({ transitionDelay: `${ms}ms` });

  const stats = project.overview?.stats?.slice(0, 3) ?? [];
  const cleanTitle = hero.title?.replace(/\n/g, ' ') || 'Project';
  const hasHighlights = Boolean(hero.highlightsUrl);
  const isExternalHighlights = hero.highlightsUrl ? /^https?:\/\//.test(hero.highlightsUrl) : false;
  const highlightsLinkProps = isExternalHighlights
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  /* Art-directed, optimised banner (mobile vs desktop) */
  const common = { alt: cleanTitle, fill: true, priority: true, sizes: '100vw', quality: 80 };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: hero.desktopBannerImage || hero.bannerImage });
  const {
    props: { srcSet: mobileSrcSet, ...bannerImgProps },
  } = getImageProps({ ...common, src: hero.mobileBannerImage || hero.bannerImage });

  /* Optional videos - only rendered when a valid YouTube link exists */
  const videos = [
    { label: 'Walkthrough', title: 'Walkthrough Video', url: hero.walkthroughVideoUrl },
    { label: 'Top Reasons', title: 'Top Reasons Video', url: hero.topReasonsVideoUrl },
    { label: 'Model House', title: 'Model House Video', url: hero.modelHouseVideoUrl },
  ]
    .map((v) => ({ ...v, id: getYoutubeId(v.url) }))
    .filter((v): v is typeof v & { id: string } => Boolean(v.id));

  const hasRight = hasHighlights || videos.length > 0;

  return (
    <>
      <section className="bg-brand-navy relative isolate flex min-h-svh w-full flex-col overflow-hidden">
        {/* =========================================================
            BACKGROUND IMAGE (slow zoom + subtle parallax)
        ========================================================= */}
        <div
          className="absolute inset-0 -z-10 will-change-transform"
          style={{ transform: `translate3d(0, ${scrollY * 0.16}px, 0)` }}
        >
          <div
            className={`relative h-full w-full transition-transform duration-3000 ease-out ${
              mounted ? 'scale-100' : 'scale-125'
            }`}
          >
            <picture>
              <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
              <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...bannerImgProps} alt={cleanTitle} className="object-cover object-center" />
            </picture>
          </div>
        </div>

        {/* =========================================================
            OVERLAYS (strong at the bottom for phone legibility)
        ========================================================= */}
        <div
          aria-hidden="true"
          className="from-brand-navy/70 via-brand-navy/15 pointer-events-none absolute inset-0 -z-10 bg-linear-to-r to-transparent"
        />
        <div
          aria-hidden="true"
          className="from-brand-navy via-brand-navy/55 pointer-events-none absolute inset-0 -z-10 bg-linear-to-t via-35% to-transparent to-70%"
        />
        <div
          aria-hidden="true"
          className="from-brand-navy/60 pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b to-transparent"
        />
        <div
          aria-hidden="true"
          className="bg-brand-gold/15 pointer-events-none absolute top-1/3 -right-40 -z-10 h-120 w-120 rounded-full blur-3xl"
        />

        {/* =========================================================
            TOP BAR: LOGO (frosted chip) + RERA
        ========================================================= */}
        {/* {(hero.logo || hero.reraNumber) && (
          <div
            className={`relative z-20 flex items-start justify-between gap-4 px-5 pt-5 md:px-14 md:pt-8 ${revealClass}`}
            style={delay(100)}
          >
            {hero.logo ? (
              <div className="rounded-xl border border-white/30 bg-white/45 px-3 py-1.5 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)] backdrop-blur-md md:px-4 md:py-2.5">
                <Image
                  src={hero.logo}
                  alt={`${cleanTitle} logo`}
                  width={180}
                  height={64}
                  priority
                  className="h-8 w-auto object-contain md:h-12"
                />
              </div>
            ) : (
              <span />
            )}

            {hero.reraNumber && (
              <p className="max-w-[58%] rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-right text-[8px] leading-snug tracking-[0.14em] text-white/85 backdrop-blur-md md:text-[10px]">
                <span className="text-white/55">RERA </span>
                <span className="font-medium wrap-break-word">{hero.reraNumber}</span>
              </p>
            )}
          </div>
        )} */}

        {/* =========================================================
            MAIN CONTENT
        ========================================================= */}
        <div
          className="relative z-10 flex flex-1 flex-col justify-end gap-7 px-5 pt-10 pb-6 md:gap-10 md:px-14 md:pb-10"
          style={{ opacity: Math.max(0, 1 - scrollY / 600) }}
        >
          {/* ---------- Title block ---------- */}
          <div className="max-w-3xl">
            {hero.eyebrow && (
              <div
                className={`mb-4 flex items-center gap-3 md:mb-5 ${revealClass}`}
                style={delay(250)}
              >
                <span className="bg-brand-gold h-px w-8 md:w-12" />
                <p className="text-brand-gold text-[9px] font-semibold tracking-[0.32em] uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] md:text-xs">
                  {hero.eyebrow}
                </p>
              </div>
            )}

            {hero.title && (
              <h1
                className={`text-[42px] leading-[0.98] font-light tracking-[-0.045em] whitespace-pre-line text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)] min-[400px]:text-[46px] sm:text-6xl md:text-7xl xl:text-[78px] ${revealClass}`}
                style={delay(450)}
              >
                {hero.title}
              </h1>
            )}

            {(hero.location || hero.bhkText) && (
              <div
                className={`mt-4 flex flex-col gap-2 md:mt-6 ${revealClass}`}
                style={delay(650)}
              >
                {hero.location && (
                  <span className="flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] text-white/90 uppercase md:text-[11px]">
                    <PinIcon />
                    {hero.location}
                  </span>
                )}
                {hero.bhkText && (
                  <span className="text-[11px] tracking-wide text-white/70 md:text-xs">
                    {hero.bhkText}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* ---------- Bottom row ---------- */}
          <div className="flex flex-col gap-6 sm:gap-7 xl:flex-row xl:items-end xl:justify-between xl:gap-10">
            {/* LEFT: CTAs + stats */}
            <div
              className={`flex w-full max-w-xl flex-col gap-4 sm:gap-5 ${revealClass}`}
              style={delay(850)}
            >
              {/* CTA row: compact + content-sized on phone, original on sm+ */}
              <div className="flex flex-row flex-wrap items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={handleSiteVisitClick}
                  onMouseEnter={loadPopup}
                  className={`${goldBtn} px-5 sm:px-9`}
                >
                  <GoldFx />
                  <span className={btnText}>Book a Site Visit</span>
                </button>

                {hero.brochureUrl && (
                  <button
                    type="button"
                    onClick={handleBrochureClick}
                    onMouseEnter={loadPopup}
                    className={`${goldBtn} px-5 sm:px-8`}
                  >
                    <GoldFx />
                    <span className={btnText}>Brochure</span>
                  </button>
                )}

                {/* Phone only: Highlights joins this row (sm+ keeps it in the right column) */}
                {hasHighlights && (
                  <a
                    href={hero.highlightsUrl}
                    {...highlightsLinkProps}
                    className={`${goldBtn} px-5 sm:hidden`}
                  >
                    <GoldFx />
                    <span className={btnText}>Highlights</span>
                  </a>
                )}
              </div>

              {/* Stats (glass box, equal columns) */}
              {stats.length > 0 && (
                <div className="grid grid-cols-3 divide-x divide-white/15 overflow-hidden rounded-xl border border-white/20 bg-white/10 backdrop-blur-md">
                  {stats.map((stat, index) => (
                    <div
                      key={`${stat.label}-${index}`}
                      className="flex min-w-0 flex-col items-start justify-start px-3 py-4 md:px-6 md:py-5"
                    >
                      <p className="text-xl leading-none font-semibold tracking-tight text-white md:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-[8px] leading-snug tracking-[0.14em] text-white/65 uppercase md:text-[10px] md:tracking-[0.16em]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT: Highlights (sm+) with the videos */}
            {hasRight && (
              <div
                className={`flex w-full flex-col gap-6 xl:mr-24 xl:w-auto xl:items-end ${
                  videos.length === 0 ? 'max-sm:hidden' : ''
                } ${revealClass}`}
                style={delay(1000)}
              >
                {hasHighlights && (
                  <div className="hidden sm:block">
                    <a
                      href={hero.highlightsUrl}
                      {...highlightsLinkProps}
                      className={`${goldBtn} px-8`}
                    >
                      <GoldFx />
                      <span className={btnText}>
                        <HighlightIcon />
                        Highlights
                      </span>
                    </a>
                  </div>
                )}

                {videos.length > 0 && (
                  <div className="w-full xl:w-auto">
                    <div className="mb-3 flex items-center gap-3 xl:justify-end">
                      <span className="bg-brand-gold h-px w-6" />
                      <p className="text-[9px] font-medium tracking-[0.28em] text-white/75 uppercase">
                        Watch
                      </p>
                    </div>

                    <div className="scrollbar-none -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 xl:mx-0 xl:snap-none xl:overflow-visible xl:px-0 [&::-webkit-scrollbar]:hidden">
                      {videos.map((video) => (
                        <button
                          key={video.label}
                          type="button"
                          onClick={() =>
                            setActiveVideo({
                              title: video.title,
                              src: `https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`,
                            })
                          }
                          aria-label={`Play ${video.title}`}
                          className="group w-36 shrink-0 cursor-pointer snap-start overflow-hidden rounded-lg border border-white/30 bg-black/40 text-left shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/70 sm:w-40 xl:w-36"
                        >
                          <div className="relative aspect-video w-full overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                              alt=""
                              loading="lazy"
                              draggable={false}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <span className="absolute inset-0 bg-black/35 transition-colors duration-300 group-hover:bg-black/15" />
                            <span className="bg-brand-gold absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                              <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
                            </span>
                          </div>

                          <p className="px-3 py-2 text-[9px] font-medium tracking-[0.16em] text-white uppercase">
                            {video.label}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* =========================================================
            SCROLL CUE
        ========================================================= */}
        <div className="pointer-events-none absolute top-1/2 right-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-2 text-white/60 2xl:flex">
          <span className="text-[9px] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="bg-brand-gold/70 h-12 w-px animate-pulse" />
        </div>

        {/* =========================================================
            YOUTUBE VIDEO MODAL
        ========================================================= */}
        {activeVideo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="bg-brand-navy/90 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm md:p-10"
            onClick={closeVideo}
          >
            <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={closeVideo}
                aria-label="Close video"
                className="absolute -top-11 right-0 flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
              >
                Close
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>

              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl">
                <iframe
                  src={activeVideo.src}
                  title={activeVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}
      </section>

      <EnquiryModal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        isDownload={modalMode === 'brochure'}
        brochureUrl={modalMode === 'brochure' ? hero.brochureUrl : undefined}
        // projectName={projectName}
      />
    </>
  );
}