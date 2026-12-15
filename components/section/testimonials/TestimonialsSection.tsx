"use client";

import { Marquee } from "@/components/ui/marquee";
import TestimonialCard from "./TestimonialCard";

type Item = {
  id: string;
  name: string;
  location: string;
  quote: string;
  avatar?: string;
};

// A row must be wider than the screen for the loop to look seamless,
// so short rows are repeated until they hold at least `min` cards.
const fillRow = (data: Item[], min = 4) =>
  Array.from({ length: Math.max(1, Math.ceil(min / data.length)) }).flatMap(() => data);

export default function TestimonialsSection({
  label,
  heading,
  items,
}: {
  label: string;
  heading: string[];
  items: Item[];
}) {
  if (!items.length) return null;

  const firstRow = items.filter((_, i) => i % 2 === 0);
  const secondRow = items.filter((_, i) => i % 2 !== 0);

  const rows = [
    { data: fillRow(firstRow), reverse: false, duration: "[--duration:40s]" },
    // {
    //   data: fillRow(secondRow.length ? secondRow : firstRow),
    //   reverse: true,
    //   duration: "[--duration:45s]",
    // },
  ];

  return (
    <section className="overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="mx-auto max-w-7xl px-4">
        <p className="mb-3 flex items-center gap-3 text-[11px] uppercase tracking-widest text-[#1b2150]">
          <span className="h-px w-5 bg-[#1b2150]" />
          {label}
        </p>

        <h2 className="text-3xl leading-tight text-[#1b2150] sm:text-4xl lg:text-5xl">
          {heading.map((line, index) => (
            <span key={index} className="block">
              {line}
            </span>
          ))}
        </h2>

        {/* Marquee now lives inside the same container as the heading */}
        <div className="relative mt-12 flex w-full flex-col items-center justify-center overflow-hidden">
          {rows.map((row, rowIndex) => (
            <Marquee
              key={rowIndex}
              reverse={row.reverse}
              pauseOnHover
              className={`${row.duration} [--gap:1rem]`}
            >
              {row.data.map((item, i) => (
                <TestimonialCard key={`${rowIndex}-${item.id}-${i}`} {...item} />
              ))}
            </Marquee>
          ))}

          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-page to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-page to-transparent md:w-24" />
        </div>
      </div>
    </section>
  );
}
