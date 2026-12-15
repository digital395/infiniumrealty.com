'use client';

import { useEffect, useMemo, useState } from 'react';
import useMeasure from 'react-use-measure';
import { a, useTransition } from '@react-spring/web';
import PlaceholderImage from '@/components/commons/PlaceholderImage';

type GalleryItem = {
  id: string;
  src?: string;
  alt: string;
  ratio: number;
  videoUrl?: string;
};

type MasonryItem = GalleryItem & {
  x: number;
  y: number;
  width: number;
  height: number;
};

type MasonryGalleryProps = {
  title: string;
  description?: string;
  images: GalleryItem[];
};

const GAP = 24;
const SHUFFLE_INTERVAL = 3000;

function shuffleItems<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export default function MasonryGallery({ title, description, images }: MasonryGalleryProps) {
  const [ref, bounds] = useMeasure();
  const width = bounds.width;

  const [reduceMotion, setReduceMotion] = useState<boolean>(false);
  const [items, setItems] = useState<GalleryItem[]>(images);

  // Detect reduced-motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduceMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent): void => {
      setReduceMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Sync incoming images
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(images);
  }, [images]);

  // Shuffle gallery items
  useEffect(() => {
    if (reduceMotion || items.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setItems((currentItems) => shuffleItems(currentItems));
    }, SHUFFLE_INTERVAL);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [reduceMotion, items.length]);

  // Responsive column count
  const columns: number = width < 560 ? 2 : width < 900 ? 2 : 3;

  // Calculate masonry layout
  //   const layout = useMemo(() => {
  //     const columnHeights: number[] = Array(columns).fill(0);

  //     const itemWidth =
  //       width > 0 ? (width - GAP * (columns - 1)) / columns : 0;

  //     const masonryItems: MasonryItem[] = items.map((item) => {
  //       const shortestColumn = columnHeights.indexOf(
  //         Math.min(...columnHeights)
  //       );

  //       const itemHeight =
  //         item.ratio > 0 ? itemWidth / item.ratio : itemWidth;

  //       const x = shortestColumn * (itemWidth + GAP);
  //       const y = columnHeights[shortestColumn];

  //       columnHeights[shortestColumn] += itemHeight + GAP;

  //       return {
  //         ...item,
  //         x,
  //         y,
  //         width: itemWidth,
  //         height: itemHeight,
  //       };
  //     });

  //     const containerHeight =
  //       width > 0 && masonryItems.length > 0
  //         ? Math.max(...columnHeights) - GAP
  //         : 0;

  //     return {
  //       masonryItems,
  //       containerHeight: Math.max(0, containerHeight),
  //     };
  //   }, [columns, items, width]);
  const layout = useMemo(() => {
    const availableItemWidth = width > 0 ? (width - GAP * (columns - 1)) / columns : 0;

    // Prevent thumbnails from becoming too large
    const itemWidth = Math.min(availableItemWidth, 260);

    const rowCount = Math.ceil(items.length / columns);

    const rowHeights = Array.from({ length: rowCount }, (_, row) => {
      const rowItems = items.slice(row * columns, (row + 1) * columns);

      return Math.max(
        0,
        ...rowItems.map((item) => (item.ratio > 0 ? itemWidth / item.ratio : itemWidth)),
      );
    });

    const totalGridWidth = columns * itemWidth + (columns - 1) * GAP;

    const gridOffsetX = Math.max(0, (width - totalGridWidth) / 2);

    const masonryItems: MasonryItem[] = items.map((item, index) => {
      const row = Math.floor(index / columns);
      const column = index % columns;

      const rowStart = row * columns;
      const rowItemCount = Math.min(columns, items.length - rowStart);

      // Center incomplete rows
      const rowOffsetX = ((columns - rowItemCount) * (itemWidth + GAP)) / 2;

      const y = rowHeights.slice(0, row).reduce((total, height) => total + height + GAP, 0);

      const itemHeight = item.ratio > 0 ? itemWidth / item.ratio : itemWidth;

      return {
        ...item,
        x: gridOffsetX + rowOffsetX + column * (itemWidth + GAP),
        y,
        width: itemWidth,
        height: itemHeight,
      };
    });

    const containerHeight =
      rowHeights.reduce((total, height) => total + height, 0) + Math.max(0, rowCount - 1) * GAP;

    return {
      masonryItems,
      containerHeight,
    };
  }, [columns, items, width]);

  // React Spring transitions
  const transitions = useTransition<MasonryItem, object>(layout.masonryItems, {
    keys: (item: MasonryItem) => item.id,

    from: (item: MasonryItem) => ({
      x: item.x,
      y: item.y,
      width: item.width,
      height: item.height,
      opacity: 0,
    }),

    enter: (item: MasonryItem) => ({
      x: item.x,
      y: item.y,
      width: item.width,
      height: item.height,
      opacity: 1,
    }),

    update: (item: MasonryItem) => ({
      x: item.x,
      y: item.y,
      width: item.width,
      height: item.height,
      opacity: 1,
    }),

    leave: {
      opacity: 0,
    },

    config: {
      mass: 5,
      tension: 500,
      friction: 100,
    },

    trail: reduceMotion ? 0 : 25,
    immediate: reduceMotion,
  });

  return (
    <section className="px-4 py-2 md:py-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-2 text-left font-serif text-sm tracking-[0.2em] text-[#1b2150] uppercase sm:text-base">
          {title}
        </h2>
        <p className="mb-20 max-w-3xl text-left text-[#1b2150]">{description}</p>

        <div ref={ref} className="relative w-full" style={{ height: layout.containerHeight }}>
          {transitions((springStyle, item) => (
            <a.div
              style={springStyle}
              className="group absolute top-0 left-0 overflow-hidden rounded-2xl shadow-md will-change-transform"
            >
              <a
                href={item.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-full w-full overflow-hidden rounded-2xl"
                aria-label={`Watch ${item.alt}`}
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                  <PlaceholderImage
                    src={item.src}
                    alt={item.alt}
                    label={`Gallery ${item.id}`}
                    sizes="(min-width: 900px) 260px, (min-width: 560px) 40vw, 45vw"
                  />
                </div>

                <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors duration-300 group-hover:bg-black/30">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-[#1b2150]">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </a>
            </a.div>
          ))}
        </div>
      </div>
    </section>
  );
}
