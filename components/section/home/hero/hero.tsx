'use client';

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent as ReactTouchEvent,
} from 'react';
import PropertyHeroSlide, { type PropertySlideData } from './property';

type HeroSlide =
  | {
      type: 'video';
      src: string;
    }
  | {
      type: 'banner';
      desktopSrc?: string;
      mobileSrc?: string;
      alt?: string;
    }
  | PropertySlideData;

type HeroCarouselProps = {
  slides: HeroSlide[];
  interval?: number;
};

/*
 * ============================================================
 * DESKTOP DETECTION
 *
 * useSyncExternalStore reads the media query synchronously, so there is no
 * extra effect + re-render pass after mount (previously: mount as "mobile",
 * then effect flips to desktop, then everything re-renders again).
 * ============================================================
 */

let desktopMql: MediaQueryList | undefined;
const getMql = () => (desktopMql ??= window.matchMedia('(min-width: 1024px)'));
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

/* Stable key for the indicator dots (computed once per slide list) */
function slideKey(slide: HeroSlide): string {
  if (slide.type === 'video') return `video-${slide.src}`;
  if (slide.type === 'banner') {
    return `banner-${slide.desktopSrc || ''}-${slide.mobileSrc || ''}`;
  }
  return `property-${slide.buildingImage}`;
}

/* The image URL the browser will actually show for a banner at this breakpoint */
function bannerSrc(
  slide: Extract<HeroSlide, { type: 'banner' }>,
  desktop: boolean,
): string | undefined {
  return desktop
    ? slide.desktopSrc || slide.mobileSrc
    : slide.mobileSrc || slide.desktopSrc;
}

/*
 * ============================================================
 * BOTTOM INDICATORS
 * Clickable on desktop + phone.
 * Memoised: only re-renders when the active slide changes.
 * ============================================================
 */

const Dots = memo(function Dots({
  keys,
  active,
  onSelect,
}: {
  keys: string[];
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-2">
      {keys.map((key, index) => (
        <button
          key={key}
          type="button"
          onClick={(event) => {
            // Prevent the click from being interpreted as
            // part of a drag gesture.
            event.stopPropagation();
            onSelect(index);
          }}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={index === active}
          className={`h-2 rounded-full transition-[width,background-color] ${
            index === active ? 'w-8 bg-white' : 'w-2 bg-white/50'
          }`}
        />
      ))}
    </div>
  );
});

export default function HeroCarousel({ slides, interval = 5000 }: HeroCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Swipe / drag tracking
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const mouseStartX = useRef<number | null>(null);
  const isDragging = useRef(false);

  // Is the hero on screen (± 300px)? Used to pause the video when scrolled away.
  const inViewRef = useRef(true);

  const isDesktop = useIsDesktop();
  const [shouldLoad, setShouldLoad] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  /*
   * ============================================================
   * FILTER VIDEO ON MOBILE
   *
   * PERF: memoised. Before, a brand-new array was created on every render and
   * handed to <PropertyHeroSlide slides={...}>, which made that child see
   * "new" props on every tick.
   * ============================================================
   */

  const visibleSlides = useMemo(
    () => (isDesktop ? slides : slides.filter((slide) => slide.type !== 'video')),
    [isDesktop, slides],
  );

  const slideCount = visibleSlides.length;
  const slideKeys = useMemo(() => visibleSlides.map(slideKey), [visibleSlides]);

  /*
   * ============================================================
   * KEEP ACTIVE INDEX VALID
   *
   * `safeIndex` is used for rendering, so there is never a frame where the
   * index is out of range (which used to render nothing for one frame).
   * ============================================================
   */

  const safeIndex = activeIndex >= slideCount ? 0 : activeIndex;

  useEffect(() => {
    if (activeIndex >= slideCount) {
      setActiveIndex(0);
    }
  }, [activeIndex, slideCount]);

  /*
   * ============================================================
   * LOAD HERO WHEN NEAR VIEWPORT (+ pause video when it leaves the screen)
   * ============================================================
   */

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    if (!isDesktop) {
      setShouldLoad(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          setShouldLoad(true);
        }

        // PERF: don't decode/play video nobody can see
        const video = videoRef.current;
        if (video) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      {
        rootMargin: '300px',
      },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [isDesktop]);

  /*
   * ============================================================
   * ACTIVE SLIDE
   * ============================================================
   */

  const activeSlide = visibleSlides[safeIndex];
  const activeType = activeSlide?.type;

  /*
   * ============================================================
   * VIDEO
   * ============================================================
   */

  useEffect(() => {
    if (!shouldLoad || !isDesktop) return;

    if (activeType !== 'video') {
      return;
    }

    const video = videoRef.current;

    if (!video) return;

    const playVideo = async () => {
      try {
        if (inViewRef.current) {
          await video.play();
        } else {
          video.pause();
        }
      } catch {
        // Autoplay may be blocked by the browser.
      }
    };

    playVideo();

    return () => {
      video.pause();
    };
  }, [safeIndex, shouldLoad, isDesktop, activeType]);

  /*
   * ============================================================
   * PRELOAD THE NEXT BANNER
   *
   * Only the active slide is mounted, so previously the next image started
   * downloading *after* the slide changed, leaving a dark/blank frame until it
   * arrived. Warming it up in the background makes the switch instant.
   * ============================================================
   */

  useEffect(() => {
    if (slideCount < 2) return;

    const next = visibleSlides[(safeIndex + 1) % slideCount];

    if (next?.type !== 'banner') return;

    const src = bannerSrc(next, isDesktop);

    if (!src) return;

    const image = new Image();
    image.decoding = 'async';
    image.src = src;
  }, [safeIndex, slideCount, visibleSlides, isDesktop]);

  /*
   * ============================================================
   * NEXT
   * ============================================================
   */

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => {
      if (slideCount === 0) return 0;

      return (current + 1) % slideCount;
    });
  }, [slideCount]);

  /*
   * ============================================================
   * PREVIOUS
   * ============================================================
   */

  const previousSlide = useCallback(() => {
    setActiveIndex((current) => {
      if (slideCount === 0) return 0;

      return (current - 1 + slideCount) % slideCount;
    });
  }, [slideCount]);

  /*
   * ============================================================
   * TOUCH SWIPE
   *
   * Works on phone/tablet.
   * Vertical scrolling is preserved.
   * Only a horizontal swipe changes slides.
   * ============================================================
   */

  const handleTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    if (slideCount <= 1) return;

    const touch = event.touches[0];

    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (event: ReactTouchEvent<HTMLElement>) => {
    if (slideCount <= 1 || touchStartX.current === null || touchStartY.current === null) {
      return;
    }

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    // Ignore mostly-vertical gestures so page scrolling still works.
    if (Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    // Minimum swipe distance.
    const swipeThreshold = 50;

    if (Math.abs(deltaX) < swipeThreshold) {
      return;
    }

    if (deltaX < 0) {
      nextSlide();
    } else {
      previousSlide();
    }
  };

  /*
   * ============================================================
   * MOUSE DRAG
   *
   * Allows manual dragging on desktop.
   * ============================================================
   */

  const handleMouseDown = (event: ReactMouseEvent<HTMLElement>) => {
    if (slideCount <= 1) return;

    mouseStartX.current = event.clientX;
    isDragging.current = true;
  };

  const handleMouseUp = (event: ReactMouseEvent<HTMLElement>) => {
    if (slideCount <= 1 || mouseStartX.current === null || !isDragging.current) {
      return;
    }

    const deltaX = event.clientX - mouseStartX.current;

    mouseStartX.current = null;
    isDragging.current = false;

    const dragThreshold = 50;

    if (Math.abs(deltaX) < dragThreshold) {
      return;
    }

    if (deltaX < 0) {
      nextSlide();
    } else {
      previousSlide();
    }
  };

  const handleMouseLeave = () => {
    mouseStartX.current = null;
    isDragging.current = false;
  };

  /*
   * ============================================================
   * AUTO SLIDE
   *
   * Video:
   *   NEVER auto advances.
   *
   * Property:
   *   NEVER auto advances.
   *
   * Banner:
   *   Auto advances.
   * ============================================================
   */

  useEffect(() => {
    if (!shouldLoad || slideCount <= 1) {
      return;
    }

    if (activeType === 'video') {
      return;
    }

    const timer = window.setTimeout(() => {
      nextSlide();
    }, interval);

    return () => {
      window.clearTimeout(timer);
    };
  }, [shouldLoad, safeIndex, interval, nextSlide, slideCount, activeType]);

  /*
   * ============================================================
   * EMPTY STATE
   * ============================================================
   */

  if (!slideCount || !activeSlide) {
    return null;
  }

  return (
    <section
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      // touch-pan-y: tells the browser horizontal swipes belong to us, so it never
      // cancels the touch mid-swipe (which made swipes feel unreliable).
      className="relative isolate mx-auto aspect-400/767 w-full touch-pan-y overflow-hidden bg-black lg:aspect-1520/750"
    >
      {/* ========================================================
          VIDEO
          Desktop ONLY
          ======================================================== */}

      {isDesktop && shouldLoad && activeSlide.type === 'video' && (
        <video
          ref={videoRef}
          key={activeSlide.src}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          controls={false}
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          aria-hidden="true"
        >
          <source src={activeSlide.src} type="video/mp4" />
        </video>
      )}

      {/* ========================================================
          BANNER
          Desktop + Mobile
          ======================================================== */}

      {activeSlide.type === 'banner' && (
        <picture className="absolute inset-0 block h-full w-full">
          {activeSlide.mobileSrc && (
            <source media="(max-width: 1023px)" srcSet={activeSlide.mobileSrc} />
          )}

          {activeSlide.desktopSrc && (
            <source media="(min-width: 1024px)" srcSet={activeSlide.desktopSrc} />
          )}

          {(activeSlide.mobileSrc || activeSlide.desktopSrc) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={activeSlide.mobileSrc || activeSlide.desktopSrc}
              alt={activeSlide.alt || ''}
              // The first slide is the LCP image: fetch it first. Later slides are
              // already warmed by the preload effect above.
              fetchPriority={safeIndex === 0 ? 'high' : 'auto'}
              decoding="async"
              // stops the browser's native image-drag from fighting the swipe/drag
              draggable={false}
              className="h-full w-full object-cover"
            />
          )}
        </picture>
      )}

      {/* ========================================================
          PROPERTY
          ======================================================== */}

      {activeSlide.type === 'property' && (
        <PropertyHeroSlide slides={visibleSlides} active={safeIndex} slideMs={interval} />
      )}

      {/* ========================================================
          OVERLAY
          ======================================================== */}

      <div className="pointer-events-none absolute inset-0 bg-black/20" />

      {/* ========================================================
          BOTTOM INDICATORS
          ======================================================== */}

      {slideCount > 1 && <Dots keys={slideKeys} active={safeIndex} onSelect={setActiveIndex} />}
    </section>
  );
}
