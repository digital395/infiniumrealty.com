'use client';

import {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
} from 'react';
import PropertyHeroSlide, { type PropertyLabels, type PropertySlideData } from './property';


export type HeroSlide =
  | { type: 'video'; src: string }
  | { type: 'banner'; desktopSrc?: string; mobileSrc?: string; alt?: string }
  | PropertySlideData;

export type HeroLabels = PropertyLabels & { goToSlide: string };

type HeroCarouselProps = {
  slides: HeroSlide[];
  labels: HeroLabels;
  interval?: number;
};

let mql: MediaQueryList | undefined;
const getMql = () => (mql ??= window.matchMedia('(min-width: 1024px)'));
const subscribe = (notify: () => void) => {
  const m = getMql();
  m.addEventListener('change', notify);
  return () => m.removeEventListener('change', notify);
};
const useIsDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => getMql().matches,
    () => false,
  );

const slideKey = (s: HeroSlide) =>
  s.type === 'video'
    ? `video-${s.src}`
    : s.type === 'banner'
      ? `banner-${s.desktopSrc ?? ''}-${s.mobileSrc ?? ''}`
      : `property-${s.buildingImage}`;

const Dots = memo(function Dots({
  keys,
  active,
  label,
  onSelect,
}: {
  keys: string[];
  active: number;
  label: string;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 sm:bottom-6 min-[120rem]:bottom-10">
      {keys.map((key, i) => (
        <button
          key={key}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(i);
          }}
          aria-label={`${label} ${i + 1}`}
          aria-current={i === active}
          className="flex h-6 items-center px-2 min-[120rem]:h-9 min-[120rem]:px-2.5"
        >
          <span
            className={`block h-2 rounded-full transition-[width,background-color] min-[120rem]:h-3 ${
              i === active
                ? 'w-8 bg-white min-[120rem]:w-12'
                : 'w-2 bg-white/50 min-[120rem]:w-3'
            }`}
          />
        </button>
      ))}
    </div>
  );
});


export default function HeroCarousel({ slides, labels, interval = 5000 }: HeroCarouselProps) {
  const isDesktop = useIsDesktop();

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(true);

  const visible = useMemo(
    () => (isDesktop ? slides : slides.filter((s) => s.type !== 'video')),
    [isDesktop, slides],
  );
  const keys = useMemo(() => visible.map(slideKey), [visible]);

  const count = visible.length;
  const active = index >= count ? 0 : index; 
  const slide = visible[active];

  const go = (n: number) => setIndex(((n % count) + count) % count);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin: '200px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, active, isDesktop]);

  useEffect(() => {
    if (count < 2 || !inView || slide?.type === 'video') return;
    const t = setTimeout(() => setIndex((active + 1) % count), interval);
    return () => clearTimeout(t);
  }, [active, count, inView, interval, slide?.type]);

  useEffect(() => {
    if (count < 2) return;
    const next = visible[(active + 1) % count];
    if (next?.type !== 'banner') return;
    const src = isDesktop ? next.desktopSrc || next.mobileSrc : next.mobileSrc || next.desktopSrc;
    if (src) new window.Image().src = src;
  }, [active, count, visible, isDesktop]);

  const onPointerDown = (e: PointerEvent) => {
    pointerStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: PointerEvent) => {
    const s = pointerStart.current;
    pointerStart.current = null;
    if (!s || count < 2) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? active + 1 : active - 1);
  };

  if (!slide) return null;

  return (
    <section
      ref={sectionRef}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (pointerStart.current = null)}
      className="relative isolate mx-auto aspect-400/767 w-full touch-pan-y overflow-hidden bg-black select-none lg:aspect-1520/750"
    >
      {slide.type === 'video' && isDesktop && (
        <video
          ref={videoRef}
          key={slide.src}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-hidden="true"
        >
          <source src={slide.src} type="video/mp4" />
        </video>
      )}

      {slide.type === 'banner' && (slide.mobileSrc || slide.desktopSrc) && (
        <picture className="absolute inset-0 block h-full w-full">
          {slide.mobileSrc && <source media="(max-width: 1023px)" srcSet={slide.mobileSrc} />}
          {slide.desktopSrc && <source media="(min-width: 1024px)" srcSet={slide.desktopSrc} />}
          <img
            src={slide.mobileSrc || slide.desktopSrc}
            alt={slide.alt || ''}
            fetchPriority={active === 0 ? 'high' : 'auto'}
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </picture>
      )}

      {slide.type === 'property' && (
        <PropertyHeroSlide slides={visible} active={active} slideMs={interval} labels={labels} />
      )}

      <div className="pointer-events-none absolute inset-0 bg-black/20" />

      {count > 1 && <Dots keys={keys} active={active} label={labels.goToSlide} onSelect={go} />}
    </section>
  );
}